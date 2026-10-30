import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Input, OnChanges, OnDestroy, Output, SimpleChanges, ViewChild, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Subscription } from 'rxjs';
import * as L from 'leaflet';
import { IdentifyJunkshop, JunkshopSearchLocation } from '../../models/nearby-junkshop.model';
import { NearbyJunkshopService } from '../../services/nearby-junkshop.service';

@Component({
  selector: 'app-identify-route-map-modal',
  imports: [DecimalPipe],
  templateUrl: './route-map-modal.html',
  styleUrl: './route-map-modal.css',
})
export class RouteMapModal implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('mapHost', { static: true }) private mapHost!: ElementRef<HTMLDivElement>;
  @ViewChild('dialog') private dialog?: ElementRef<HTMLElement>;
  @ViewChild('closeButton') private closeButton?: ElementRef<HTMLButtonElement>;
  @Input({ required: true }) shops: IdentifyJunkshop[] = [];
  @Input({ required: true }) selectedShopId = 0;
  @Input({ required: true }) startLocation!: JunkshopSearchLocation;
  @Output() readonly selectedShopIdChange = new EventEmitter<number>();
  @Output() readonly close = new EventEmitter<void>();

  private readonly api = inject(NearbyJunkshopService);
  readonly routeLoading = signal(false);
  readonly routeMessage = signal('');
  readonly routeDistance = signal<number | null>(null);
  readonly routeDuration = signal<number | null>(null);
  private map?: L.Map;
  private tileLayer?: L.TileLayer;
  private markers?: L.LayerGroup;
  private routeLine?: L.Polyline;
  private originMarker?: L.CircleMarker;
  private routeRequest?: Subscription;
  private resizeObserver?: ResizeObserver;
  private previouslyFocused: HTMLElement | null = null;
  private scrollLocks: Array<{ el: HTMLElement; previousOverflow: string }> = [];

  get selectedShop(): IdentifyJunkshop | undefined {
    return this.shops.find((shop) => shop.id === this.selectedShopId);
  }

  ngAfterViewInit(): void {
    // Remember where focus was so it can be handed back when the dialog closes.
    const active = document.activeElement;
    this.previouslyFocused = active instanceof HTMLElement && active !== document.body ? active : null;
    this.map = L.map(this.mapHost.nativeElement, { center: [7.448, 125.804], zoom: 14, zoomControl: true });
    this.tileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
    }).addTo(this.map);
    this.markers = L.layerGroup().addTo(this.map);
    this.updateMap();
    this.resizeObserver = new ResizeObserver(() => this.map?.invalidateSize({ pan: false }));
    this.resizeObserver.observe(this.mapHost.nativeElement);
    requestAnimationFrame(() => this.map?.invalidateSize({ pan: false }));
    this.lockPageScroll();
    this.closeButton?.nativeElement.focus();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.map) return;
    if (changes['shops'] || changes['selectedShopId'] || changes['startLocation']) this.updateMap();
  }

  ngOnDestroy(): void {
    this.routeRequest?.unsubscribe();
    this.resizeObserver?.disconnect();
    this.tileLayer?.off();
    this.markers?.clearLayers();
    this.map?.off();
    this.map?.remove();
    this.unlockPageScroll();
    // Return focus to the control that opened the dialog.
    if (this.previouslyFocused && document.contains(this.previouslyFocused)) {
      this.previouslyFocused.focus();
    }
    this.previouslyFocused = null;
  }

  @HostListener('document:keydown.escape') onEscape(): void { this.close.emit(); }

  /** Keep Tab inside the dialog while it is open (aria-modal without a trap is a promise the code must keep). */
  @HostListener('document:keydown.tab', ['$event'])
  onTab(rawEvent: Event): void {
    const event = rawEvent as KeyboardEvent;
    const dialog = this.dialog?.nativeElement;
    if (!dialog) return;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )).filter((el) => !el.hasAttribute('disabled') && el.getClientRects().length > 0);
    if (focusable.length === 0) { event.preventDefault(); return; }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    const inside = active instanceof Node && dialog.contains(active);
    if (event.shiftKey) {
      if (!inside || active === first) { event.preventDefault(); last.focus(); }
    } else if (!inside || active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /** Freeze every scrollable ancestor (page scroller + body) while the dialog is open. */
  private lockPageScroll(): void {
    const lock = (el: HTMLElement) => {
      if (this.scrollLocks.some((entry) => entry.el === el)) return;
      this.scrollLocks.push({ el, previousOverflow: el.style.overflowY });
      el.style.overflowY = 'hidden';
    };
    let node: HTMLElement | null = this.mapHost.nativeElement.parentElement;
    while (node && node !== document.body) {
      const overflowY = getComputedStyle(node).overflowY;
      if (overflowY === 'auto' || overflowY === 'scroll') lock(node);
      node = node.parentElement;
    }
    lock(document.body);
  }

  private unlockPageScroll(): void {
    this.scrollLocks.forEach(({ el, previousOverflow }) => { el.style.overflowY = previousOverflow; });
    this.scrollLocks = [];
  }

  selectShop(shop: IdentifyJunkshop): void { this.selectedShopIdChange.emit(shop.id); }

  /** Human-readable road duration that never reports "0 min" for short routes. */
  durationLabel(): string | null {
    const seconds = this.routeDuration();
    if (seconds === null || !Number.isFinite(seconds)) return null;
    if (seconds < 60) return 'under a minute';
    const minutes = Math.round(seconds / 60);
    return `about ${minutes} min`;
  }

  coordinate(shop: IdentifyJunkshop): L.LatLng | null {
    const latitude = this.parse(shop.latitude, -90, 90);
    const longitude = this.parse(shop.longitude, -180, 180);
    return latitude === null || longitude === null ? null : L.latLng(latitude, longitude);
  }

  private updateMap(): void {
    if (!this.map || !this.markers) return;
    this.markers.clearLayers();
    this.routeLine?.remove();
    this.routeLine = undefined;
    this.originMarker?.remove();
    this.originMarker = undefined;
    const bounds: L.LatLng[] = [];
    const origin = L.latLng(this.startLocation.latitude, this.startLocation.longitude);
    this.originMarker = L.circleMarker(origin, { radius: 9, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 })
      .bindPopup('Your starting location').addTo(this.map);
    bounds.push(origin);
    this.shops.forEach((shop, index) => {
      const point = this.coordinate(shop);
      if (!point) return;
      const selected = shop.id === this.selectedShopId;
      const marker = L.marker(point, {
        title: shop.name,
        alt: (selected ? 'Selected junkshop: ' : 'Junkshop: ' ) + shop.name,
        icon: this.createShopIcon(index + 1, selected),
      }).bindPopup(this.popup(shop, selected));
      marker.on('click', () => this.selectShop(shop));
      marker.addTo(this.markers!);
      bounds.push(point);
    });
    if (bounds.length > 1) this.map.fitBounds(L.latLngBounds(bounds).pad(0.15), { maxZoom: 15 });
    else this.map.setView(origin, 14);
    this.loadRoute();
  }

  private loadRoute(): void {
    this.routeRequest?.unsubscribe();
    this.routeLoading.set(false);
    this.routeMessage.set('');
    this.routeDistance.set(null);
    this.routeDuration.set(null);
    const shop = this.selectedShop;
    const destination = shop ? this.coordinate(shop) : null;
    if (!shop || !destination) { this.routeMessage.set('A road route is unavailable because this shop has no valid map coordinates.'); return; }
    this.routeLoading.set(true);
    this.routeRequest = this.api.getRoadRoute(this.startLocation, { latitude: destination.lat, longitude: destination.lng }).subscribe({
      next: (response) => {
        const route = response.code === 'Ok' ? response.routes?.[0] : undefined;
        if (!route || route.geometry.coordinates.length < 2) { this.routeMessage.set('A road route could not be found. The map and shop details are still available.'); this.routeLoading.set(false); return; }
        const points = route.geometry.coordinates.map(([longitude, latitude]) => L.latLng(latitude, longitude));
        this.routeLine = L.polyline(points, { color: '#00714d', weight: 6, opacity: 0.88 }).addTo(this.map!);
        this.map?.fitBounds(this.routeLine.getBounds().extend(L.latLng(this.startLocation.latitude, this.startLocation.longitude)).pad(0.12), { maxZoom: 15 });
        this.routeDistance.set(route.distance);
        this.routeDuration.set(route.duration);
        this.routeLoading.set(false);
      },
      error: () => { this.routeMessage.set('Road routing is temporarily unavailable. The map and shop details are still available.'); this.routeLoading.set(false); },
    });
  }

  private parse(value: number | string | null | undefined, min: number, max: number): number | null {
    if (value === null || value === undefined || (typeof value === 'string' && !value.trim())) return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= min && parsed <= max ? parsed : null;
  }

  private createShopIcon(number: number, selected: boolean): L.DivIcon {
    const pin = document.createElement('span');
    pin.textContent = String(number);
    pin.style.cssText = 'display:grid;place-items:center;width:38px;height:38px;border:3px solid #fff;border-radius:50% 50% 50% 0;background:' + (selected ? '#d97706' : '#006c49') + ';box-shadow:0 3px 10px rgba(0,53,39,.3);color:#fff;font:700 13px sans-serif;transform:rotate(-45deg)';
    pin.style.setProperty('--marker-rotation', '45deg');
    const label = document.createElement('span'); label.textContent = String(number); label.style.transform = 'rotate(45deg)'; pin.textContent = ''; pin.append(label);
    return L.divIcon({ className: '', html: pin, iconSize: [38, 38], iconAnchor: [19, 36], popupAnchor: [0, -34] });
  }

  private popup(shop: IdentifyJunkshop, selected: boolean): HTMLElement {
    const popup = document.createElement('div');
    const title = document.createElement('strong'); title.textContent = (selected ? '★ ' : '') + shop.name;
    const address = document.createElement('p'); address.textContent = [shop.address, shop.barangay, shop.city].filter(Boolean).join(', ');
    popup.append(title, address);
    return popup;
  }
}
