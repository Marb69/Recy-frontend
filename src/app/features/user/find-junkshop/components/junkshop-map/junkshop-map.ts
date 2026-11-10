import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';
import * as L from 'leaflet';
import { Junkshop, JunkshopSearchLocation } from '../../models/junkshop.model';

const TAGUM_CITY_CENTER: L.LatLngExpression = [7.448, 125.804];

/** Custom pin sized so the permanent name tooltip clears the marker. */
const JUNKSHOP_ICON = L.divIcon({
  className: 'junkshop-marker-icon',
  html: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path fill="#006c49" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"
        d="M12 2.5c-3.9 0-7 3-7 6.8 0 5.1 7 12.2 7 12.2s7-7.1 7-12.2c0-3.8-3.1-6.8-7-6.8z"/>
      <circle cx="12" cy="9.3" r="2.5" fill="#6cf8bb"/>
    </svg>`,
  iconSize: [24, 24],
  iconAnchor: [12, 24],
  popupAnchor: [0, -22],
  tooltipAnchor: [0, 0],
});

const USER_LOCATION_ICON = L.divIcon({
  className: 'junkshop-user-icon',
  html: `<span class="junkshop-user-dot" aria-hidden="true"></span>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

@Component({
  selector: 'app-junkshop-map',
  templateUrl: './junkshop-map.html',
  styleUrl: './junkshop-map.css',
})
export class JunkshopMap implements AfterViewInit, OnChanges, OnDestroy {
  private readonly http = inject(HttpClient);
  @ViewChild('mapHost', { static: true }) private mapHost!: ElementRef<HTMLDivElement>;

  @Input() shops: Junkshop[] = [];
  @Input() loading = false;
  @Input() errorMessage = '';
  @Input() searched = false;
  @Input() locationPrompt = 'Choose a material to load matching junkshops.';
  @Input() userLocation: JunkshopSearchLocation | null = null;
  /** Shop id that is currently active in the list, so its marker is highlighted. */
  @Input() selectedShopId: number | null = null;

  /** Emits when a marker (or its name label) is clicked so the page can highlight the matching card. */
  @Output() shopSelected = new EventEmitter<Junkshop>();

  readonly selectedShop = signal<Junkshop | null>(null);
  readonly validMarkerCount = signal(0);
  readonly tilesUnavailable = signal(false);
  readonly routeLoading = signal(false);
  readonly routeError = signal('');
  readonly routeSummary = signal<{ shopName: string; distance: number; duration: number } | null>(null);

  private map?: L.Map;
  private markerLayer = L.layerGroup();
  private userMarker?: L.Marker;
  private routeLayer?: L.Polyline;
  private routeStartMarker?: L.Marker;
  private routeDestinationMarker?: L.Marker;
  private shopMarkers = new Map<number, L.Marker>();
  nearestShopId: number | null = null;

  ngAfterViewInit(): void {
    this.map = L.map(this.mapHost.nativeElement, {
      center: TAGUM_CITY_CENTER,
      zoom: 13,
      zoomControl: true,
      attributionControl: true,
    });

    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    });

    tiles.on('tileerror', () => this.tilesUnavailable.set(true));
    tiles.on('tileload', () => this.tilesUnavailable.set(false));
    tiles.addTo(this.map);

    this.markerLayer.addTo(this.map);
    this.renderUserLocation();
    this.updateMarkers();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['shops'] || changes['userLocation']) {
      this.renderUserLocation();
      this.updateMarkers();
    }

    if (changes['selectedShopId']) {
      this.applyMarkerHighlight();
    }
  }

  ngOnDestroy(): void {
    this.map?.remove();
    this.map = undefined;
  }

  /** Center the map on a shop, open its popup, and highlight it. Called by the page's "View on map". */
  focusShop(shop: Junkshop): void {
    const marker = this.shopMarkers.get(shop.id);

    if (!marker || !this.map) {
      return;
    }

    const latitude = this.parseCoordinate(shop.latitude);
    const longitude = this.parseCoordinate(shop.longitude);

    if (latitude === null || longitude === null) {
      return;
    }

    this.selectedShop.set(shop);
    this.map.setView([latitude, longitude], Math.max(this.map.getZoom(), 15), { animate: true });
    marker.openPopup();
  }

  invalidateSize(): void {
    this.map?.invalidateSize({ pan: false });
  }

  showRoute(shop: Junkshop): void {
    if (this.routeLoading()) return;
    if (!this.map || !this.userLocation || !this.isValidCoordinate(this.userLocation.latitude, this.userLocation.longitude)) {
      this.routeError.set('Your current location is unavailable. Allow location access or set a valid starting location first.');
      return;
    }
    const latitude = this.parseCoordinate(shop?.latitude);
    const longitude = this.parseCoordinate(shop?.longitude);
    if (latitude === null || longitude === null || !this.isValidCoordinate(latitude, longitude)) {
      this.routeError.set(`A route cannot be drawn because ${shop.name} has no valid map coordinates.`);
      return;
    }
    const start = this.userLocation;
    this.clearRoute();
    this.routeLoading.set(true);
    this.routeError.set('');
    const url = `https://router.project-osrm.org/route/v1/driving/${start.longitude},${start.latitude};${longitude},${latitude}?overview=full&geometries=geojson`;
    this.http.get<{ code: string; routes?: Array<{ geometry: { coordinates: [number, number][] }; distance: number; duration: number }> }>(url)
      .pipe(finalize(() => this.routeLoading.set(false)))
      .subscribe({
        next: (response) => {
          const route = response.code === 'Ok' ? response.routes?.[0] : undefined;
          if (!route?.geometry.coordinates.length) {
            this.routeError.set('No road route is available between your location and this junkshop.');
            return;
          }
          const positions = route.geometry.coordinates.map(([lon, lat]) => L.latLng(lat, lon));
          this.routeLayer = L.polyline(positions, { color: '#087457', weight: 6, opacity: 0.9, lineCap: 'round', lineJoin: 'round' }).addTo(this.map!);
          this.routeStartMarker = L.marker([start.latitude, start.longitude], { title: 'Route start', icon: L.divIcon({ className: 'route-start-icon', html: '<span></span>', iconSize: [20, 20], iconAnchor: [10, 10] }) }).addTo(this.map!);
          this.routeStartMarker.bindTooltip('Start', { direction: 'top', offset: [0, -8] });
          this.routeDestinationMarker = L.marker([latitude, longitude], { title: shop.name, icon: JUNKSHOP_ICON }).addTo(this.map!);
          this.routeDestinationMarker.bindTooltip(shop.name, { direction: 'top', offset: [0, -26], className: 'junkshop-name-label' });
          this.routeSummary.set({ shopName: shop.name, distance: route.distance, duration: route.duration });
          this.map!.fitBounds(this.routeLayer.getBounds(), { padding: [56, 56], maxZoom: 16 });
        },
        error: () => this.routeError.set('Could not load a road route right now. Please try again.'),
      });
  }

  clearRoute(): void {
    this.routeLayer?.remove(); this.routeLayer = undefined;
    this.routeStartMarker?.remove(); this.routeStartMarker = undefined;
    this.routeDestinationMarker?.remove(); this.routeDestinationMarker = undefined;
    this.routeSummary.set(null);
    this.routeError.set('');
  }

  formatRouteDistance(meters: number): string {
    return meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${Math.round(meters)} m`;
  }

  formatRouteDuration(seconds: number): string {
    const minutes = Math.round(seconds / 60);
    return minutes >= 60 ? `${Math.floor(minutes / 60)} hr ${minutes % 60} min` : `${minutes} min`;
  }

  private parseCoordinate(value: number | string | null | undefined): number | null {
    if (value === null || value === undefined || value === '') {
      return null;
    }

    const parsed = Number(value);

    return Number.isFinite(parsed) ? parsed : null;
  }

  private updateMarkers(): void {
    if (!this.map) {
      return;
    }

    this.markerLayer.clearLayers();
    this.shopMarkers.clear();
    this.nearestShopId = this.findNearestShopId();

    const bounds = L.latLngBounds([]);
    let validCount = 0;

    for (const shop of this.shops) {
      const latitude = this.parseCoordinate(shop.latitude);
      const longitude = this.parseCoordinate(shop.longitude);

      if (latitude === null || longitude === null || !this.isValidCoordinate(latitude, longitude)) {
        continue;
      }

      const marker = L.marker([latitude, longitude], {
        icon: JUNKSHOP_ICON,
        title: shop.name,
        keyboard: true,
        alt: shop.name,
      });

      // Keep every shop name visible and mark the automatically selected destination.
      marker.bindTooltip(shop.name, {
        permanent: true,
        direction: 'top',
        offset: [0, -26],
        className: 'junkshop-name-label',
        opacity: 1,
      });

      marker.bindPopup(this.buildPopupHtml(shop), {
        className: 'junkshop-popup',
        maxWidth: 280,
        closeButton: true,
      });

      marker.on('click', () => {
        this.selectedShop.set(shop);
        this.applyMarkerHighlight();
        this.shopSelected.emit(shop);
      });

      marker.addTo(this.markerLayer);
      // Permanent labels only auto-open if the marker is already on the map when bound.
      marker.openTooltip();
      this.shopMarkers.set(shop.id, marker);
      bounds.extend([latitude, longitude]);
      validCount += 1;
    }

    this.validMarkerCount.set(validCount);
    if (this.nearestShopId !== null && !this.selectedShop()) {
      this.selectedShop.set(this.shops.find((shop) => shop.id === this.nearestShopId) ?? null);
    }
    this.applyMarkerHighlight();

    if (bounds.isValid()) {
      const options: L.FitBoundsOptions = { padding: [48, 48], maxZoom: 15 };

      if (this.userLocation) {
        const userLatitude = this.parseCoordinate(this.userLocation.latitude);
        const userLongitude = this.parseCoordinate(this.userLocation.longitude);

        if (userLatitude !== null && userLongitude !== null) {
          bounds.extend([userLatitude, userLongitude]);
        }
      }

      // getSize() is zero-sized in jsdom; fitBounds needs real dimensions.
      if (this.map.getSize().x > 0) {
        this.map.fitBounds(bounds, options);
      }
    } else if (this.userLocation) {
      const userLatitude = this.parseCoordinate(this.userLocation.latitude);
      const userLongitude = this.parseCoordinate(this.userLocation.longitude);

      if (userLatitude !== null && userLongitude !== null && this.map.getSize().x > 0) {
        this.map.setView([userLatitude, userLongitude], 14);
      }
    }

    if (this.nearestShopId !== null) {
      const nearestShop = this.shops.find((shop) => shop.id === this.nearestShopId) ?? null;
      this.selectedShop.set(nearestShop);
    } else if (validCount === 0) {
      this.selectedShop.set(null);
    }
  }

  private findNearestShopId(): number | null {
    if (!this.userLocation || !this.isValidCoordinate(this.userLocation.latitude, this.userLocation.longitude)) return null;
    let nearestId: number | null = null;
    let shortestDistance = Number.POSITIVE_INFINITY;
    for (const shop of this.shops) {
      const latitude = this.parseCoordinate(shop.latitude);
      const longitude = this.parseCoordinate(shop.longitude);
      if (latitude === null || longitude === null || !this.isValidCoordinate(latitude, longitude)) continue;
      const distance = this.distanceKm(this.userLocation.latitude, this.userLocation.longitude, latitude, longitude);
      if (distance < shortestDistance) { shortestDistance = distance; nearestId = shop.id; }
    }
    return nearestId;
  }

  private distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const radians = (degrees: number) => degrees * Math.PI / 180;
    const deltaLat = radians(lat2 - lat1);
    const deltaLon = radians(lon2 - lon1);
    const value = Math.sin(deltaLat / 2) ** 2 + Math.cos(radians(lat1)) * Math.cos(radians(lat2)) * Math.sin(deltaLon / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(value));
  }

  private renderUserLocation(): void {
    if (!this.map) {
      return;
    }

    if (this.userMarker) {
      this.userMarker.remove();
      this.userMarker = undefined;
    }

    const latitude = this.parseCoordinate(this.userLocation?.latitude ?? null);
    const longitude = this.parseCoordinate(this.userLocation?.longitude ?? null);

    if (latitude === null || longitude === null || !this.isValidCoordinate(latitude, longitude)) {
      return;
    }

    this.userMarker = L.marker([latitude, longitude], {
      icon: USER_LOCATION_ICON,
      title: 'Your location',
      interactive: false,
      keyboard: false,
    })
      .bindTooltip('Your location', { direction: 'bottom', offset: [0, 8], className: 'junkshop-user-label' })
      .addTo(this.map);
  }

  private applyMarkerHighlight(): void {
    for (const [id, marker] of this.shopMarkers) {
      const element = marker.getElement();

      if (!element) {
        continue;
      }

      if (this.selectedShopId !== null && id === this.selectedShopId) {
        element.classList.add('is-selected');
      } else {
        element.classList.remove('is-selected');
      }
    }
  }

  private isValidCoordinate(latitude: number, longitude: number): boolean {
    return Number.isFinite(latitude) && Number.isFinite(longitude) && Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180;
  }

  private buildPopupHtml(shop: Junkshop): string {
    const escapeHtml = (value: string): string =>
      value.replace(/[&<>"']/g, (character) => {
        const entities: Record<string, string> = {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        };

        return entities[character] ?? character;
      });

    const details: string[] = [];

    if (shop.distance_km !== null && shop.distance_km !== undefined) {
      details.push(`${escapeHtml(String(shop.distance_km))} km away`);
    }

    const locationLine = [shop.address, shop.barangay, shop.city].filter((part): part is string => Boolean(part)).join(', ');

    if (locationLine) {
      details.push(escapeHtml(locationLine));
    }

    if (shop.operating_hours) {
      details.push(`Open: ${escapeHtml(shop.operating_hours)}`);
    }

    if (shop.phone) {
      details.push(`Contact: ${escapeHtml(shop.phone)}`);
    }

    const materialNames = (shop.accepted_materials ?? []).map((material) => escapeHtml(material.name));

    return `
      <div class="junkshop-popup-body">
        <p class="junkshop-popup-name">${escapeHtml(shop.name)}</p>
        ${details.map((detail) => `<p class="junkshop-popup-detail">${detail}</p>`).join('')}
        ${
          materialNames.length > 0
            ? `<p class="junkshop-popup-detail">Accepts: ${materialNames.slice(0, 5).join(', ')}${
                materialNames.length > 5 ? '…' : ''
              }</p>`
            : ''
        }
      </div>`;
  }
}
