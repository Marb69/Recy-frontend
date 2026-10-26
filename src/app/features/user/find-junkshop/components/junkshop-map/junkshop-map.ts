import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
  signal,
} from '@angular/core';
import * as L from 'leaflet';
import { Junkshop } from '../../models/junkshop.model';

const TAGUM_CITY_CENTER: L.LatLngExpression = [7.448, 125.804];

@Component({
  selector: 'app-junkshop-map',
  templateUrl: './junkshop-map.html',
  styleUrl: './junkshop-map.css',
})
export class JunkshopMap implements AfterViewInit, OnChanges, OnDestroy {
  @ViewChild('mapHost', { static: true }) private mapHost!: ElementRef<HTMLDivElement>;

  @Input() shops: Junkshop[] = [];
  @Input() loading = false;
  @Input() errorMessage = '';
  @Input() searched = false;
  @Input() locationPrompt = 'Choose a material to load matching verified junkshops.';

  readonly selectedShop = signal<Junkshop | null>(null);
  readonly validMarkerCount = signal(0);
  readonly tilesUnavailable = signal(false);

  private map?: L.Map;
  private tileLayer?: L.TileLayer;
  private markerLayer?: L.FeatureGroup;
  private userLocationMarker?: L.CircleMarker;
  private resizeObserver?: ResizeObserver;
  private resizeFrame = 0;

  ngAfterViewInit(): void {
    if (this.map) return;

    this.map = L.map(this.mapHost.nativeElement, {
      center: TAGUM_CITY_CENTER,
      zoom: 14,
      minZoom: 11,
      maxZoom: 19,
      zoomControl: false,
      scrollWheelZoom: true,
      keyboard: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(this.map);

    this.tileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
    });
    this.tileLayer.on('tileerror', () => this.tilesUnavailable.set(true));
    this.tileLayer.on('tileload', () => this.tilesUnavailable.set(false));
    this.tileLayer.addTo(this.map);

    this.markerLayer = L.featureGroup().addTo(this.map);
    this.updateMarkers();
    this.observeMapSize();
    requestAnimationFrame(() => this.map?.invalidateSize({ pan: false }));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['shops'] && this.map) this.updateMarkers();
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    if (this.resizeFrame) cancelAnimationFrame(this.resizeFrame);
    this.tileLayer?.off();
    this.markerLayer?.clearLayers();
    this.markerLayer = undefined;
    this.userLocationMarker?.off();
    this.map?.off();
    this.map?.remove();
    this.map = undefined;
    this.tileLayer = undefined;
    this.userLocationMarker = undefined;
  }

  private updateMarkers(): void {
    if (!this.map || !this.markerLayer) return;

    this.markerLayer.clearLayers();
    this.selectedShop.set(null);

    const seenIds = new Set<number>();
    const coordinatesById = new Map<number, [number, number]>();
    const locatedShops = this.shops.filter((shop) => {
      if (!Number.isInteger(shop.id) || shop.id <= 0 || seenIds.has(shop.id)) return false;
      const latitude = this.parseCoordinate(shop.latitude, -90, 90);
      const longitude = this.parseCoordinate(shop.longitude, -180, 180);
      if (latitude === null || longitude === null) return false;

      seenIds.add(shop.id);
      coordinatesById.set(shop.id, [latitude, longitude]);
      return true;
    });

    locatedShops.forEach((shop, index) => {
      const marker = L.marker(
        coordinatesById.get(shop.id)!,
        {
          icon: this.createNumberedIcon(index + 1),
          title: shop.name,
          alt: `${shop.name}, ${shop.is_verified ? 'verified' : 'unverified'} junkshop location`,
          keyboard: true,
        },
      );

      marker.bindPopup(this.createPopupContent(shop), {
        closeButton: true,
        maxWidth: 280,
        minWidth: 190,
      });
      marker.on('click', () => this.selectedShop.set(shop));
      marker.addTo(this.markerLayer!);
    });

    this.validMarkerCount.set(locatedShops.length);
    if (locatedShops.length) {
      const bounds = this.markerLayer.getBounds();
      this.map.fitBounds(bounds.pad(0.15), { maxZoom: 15, animate: true });
    }
  }

  private parseCoordinate(
    value: number | string | null | undefined,
    minimum: number,
    maximum: number,
  ): number | null {
    if (value === null || value === undefined || (typeof value === 'string' && !value.trim())) return null;
    const coordinate = Number(value);
    return Number.isFinite(coordinate) && coordinate >= minimum && coordinate <= maximum
      ? coordinate
      : null;
  }

  showUserLocation(location: L.LatLngExpression): void {
    if (!this.map) return;

    this.userLocationMarker?.remove();
    this.userLocationMarker = L.circleMarker(location, {
      radius: 9,
      color: '#ffffff',
      weight: 3,
      fillColor: '#18a878',
      fillOpacity: 1,
    })
      .bindPopup('Your current location')
      .addTo(this.map);

    this.map.setView(location, 16, { animate: true });
  }

  private createNumberedIcon(number: number): L.DivIcon {
    const pin = document.createElement('span');
    pin.setAttribute('aria-hidden', 'true');
    pin.style.cssText = [
      'display:grid',
      'place-items:center',
      'width:36px',
      'height:36px',
      'border:3px solid #fff',
      'border-radius:50% 50% 50% 0',
      'background:#006c49',
      'box-shadow:0 3px 9px rgba(0,53,39,.32)',
      'color:#fff',
      'font:700 13px/1 "Plus Jakarta Sans",sans-serif',
      'transform:rotate(-45deg)',
    ].join(';');

    const label = document.createElement('span');
    label.textContent = String(number);
    label.style.transform = 'rotate(45deg)';
    pin.append(label);

    return L.divIcon({
      className: '',
      html: pin,
      iconSize: [36, 36],
      iconAnchor: [18, 34],
      popupAnchor: [0, -32],
    });
  }

  private createPopupContent(shop: Junkshop): HTMLElement {
    const content = document.createElement('div');
    content.style.cssText = 'min-width:170px;color:#404944;font:12px/1.5 "Plus Jakarta Sans",sans-serif';

    const title = document.createElement('strong');
    title.textContent = shop.name;
    title.style.cssText = 'display:block;margin-bottom:2px;color:#003527;font-size:14px';

    const verified = document.createElement('span');
    verified.textContent = shop.is_verified ? 'Verified junkshop' : 'Unverified junkshop';
    verified.style.cssText = 'display:block;margin-bottom:8px;color:#00714d;font-size:10px;font-weight:700';
    content.append(title, verified);

    this.appendPopupField(content, 'Address', [shop.address, shop.barangay, shop.city, shop.province]
      .filter((part): part is string => Boolean(part?.trim()))
      .join(', '));

    if (shop.accepted_materials?.length) {
      this.appendPopupField(content, 'Accepts', shop.accepted_materials.map((material) => material.name).join(', '));
    }
    if (shop.phone) this.appendPopupField(content, 'Phone', shop.phone);
    if (shop.operating_hours) this.appendPopupField(content, 'Hours', shop.operating_hours);
    if (typeof shop.distance_km === 'number' && Number.isFinite(shop.distance_km)) {
      this.appendPopupField(content, 'Distance', `${shop.distance_km.toFixed(2)} km`);
    }
    return content;
  }

  private appendPopupField(parent: HTMLElement, label: string, value: string): void {
    const field = document.createElement('p');
    field.style.margin = '0 0 5px';
    const heading = document.createElement('strong');
    heading.textContent = `${label}: `;
    field.append(heading, document.createTextNode(value));
    parent.append(field);
  }

  private observeMapSize(): void {
    if (!this.map) return;

    this.resizeObserver = new ResizeObserver(() => {
      if (this.resizeFrame) cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = requestAnimationFrame(() => {
        this.map?.invalidateSize({ pan: false, debounceMoveend: true });
        this.resizeFrame = 0;
      });
    });
    this.resizeObserver.observe(this.mapHost.nativeElement);
  }
}
