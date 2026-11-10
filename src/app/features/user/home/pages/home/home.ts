import { DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import { MaterialGuideService } from '../../../material-guide/services/material-guide.service';
import { GuideMaterial } from '../../../material-guide/models/material-guide.model';
import { FindJunkshopService } from '../../../find-junkshop/services/find-junkshop.service';
import { Junkshop, JunkshopSearchLocation } from '../../../find-junkshop/models/junkshop.model';

interface HomeNearbyShop extends Junkshop {
  is_verified: boolean;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly materialGuide = inject(MaterialGuideService);
  private readonly junkshopsApi = inject(FindJunkshopService);

  readonly featuredMaterials = signal<GuideMaterial[]>([]);
  readonly materialsLoading = signal(true);
  readonly materialsError = signal('');
  readonly nearbyShops = signal<HomeNearbyShop[]>([]);
  readonly nearbyLoading = signal(false);
  readonly nearbySearched = signal(false);
  readonly nearbyMessage = signal('');

  ngOnInit(): void {
    this.materialGuide.getMaterials({ page: 1, per_page: 4 }).subscribe({
      next: (response) => {
        this.featuredMaterials.set(response.data ?? []);
        this.materialsLoading.set(false);
      },
      error: () => {
        this.materialsError.set('Could not load featured materials right now.');
        this.materialsLoading.set(false);
      },
    });
  }

  loadNearbyShops(): void {
    if (this.nearbyLoading()) return;
    if (!this.featuredMaterials().length) {
      this.nearbyMessage.set('Nearby search is unavailable until material information loads.');
      return;
    }
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      this.nearbySearched.set(true);
      this.nearbyMessage.set('Location access is unavailable in this browser. Browse junkshops to explore facilities.');
      return;
    }

    this.nearbyLoading.set(true);
    this.nearbyMessage.set('');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => this.searchNearby({ latitude: coords.latitude, longitude: coords.longitude }),
      () => {
        this.nearbyLoading.set(false);
        this.nearbySearched.set(true);
        this.nearbyMessage.set('Location access was not available. Allow location access or browse all junkshops.');
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }

  private searchNearby(location: JunkshopSearchLocation): void {
    if (!this.isInTagumServiceArea(location)) {
      this.nearbyLoading.set(false);
      this.nearbySearched.set(true);
      this.nearbyMessage.set('Nearby junkshop search is currently available in the Tagum City area.');
      return;
    }

    const materials = this.featuredMaterials().slice(0, 4);
    forkJoin(materials.map((material) =>
      this.junkshopsApi.getNearbyJunkshops(location, material.id).pipe(catchError(() => of(null))),
    )).subscribe((responses) => {
      const successfulResponses = responses.filter((response) => response !== null);
      if (!successfulResponses.length) {
        this.nearbyLoading.set(false);
        this.nearbySearched.set(true);
        this.nearbyMessage.set('Could not load nearby junkshops right now. Please try again.');
        return;
      }

      const shops = new Map<number, HomeNearbyShop>();
      for (const response of successfulResponses) {
        for (const shop of response.data ?? []) {
          if (shop.is_verified !== true) continue;
          const existing = shops.get(shop.id);
          if (existing) {
            const materialsById = new Map([
              ...(existing.accepted_materials ?? []).map((item) => [item.id, item] as const),
              ...(shop.accepted_materials ?? []).map((item) => [item.id, item] as const),
            ]);
            existing.accepted_materials = [...materialsById.values()];
            const currentDistance = Number(existing.distance_km);
            const nextDistance = Number(shop.distance_km);
            if (Number.isFinite(nextDistance) && (!Number.isFinite(currentDistance) || nextDistance < currentDistance)) {
              existing.distance_km = nextDistance;
            }
          } else {
            shops.set(shop.id, { ...shop, is_verified: true });
          }
        }
      }

      const nearby = [...shops.values()]
        .sort((a, b) => Number(a.distance_km ?? Infinity) - Number(b.distance_km ?? Infinity))
        .slice(0, 3);
      this.nearbyShops.set(nearby);
      this.nearbyLoading.set(false);
      this.nearbySearched.set(true);
      this.nearbyMessage.set(nearby.length ? '' : 'No verified nearby junkshops accepting the featured materials were found.');
    });
  }

  private isInTagumServiceArea(location: JunkshopSearchLocation): boolean {
    const center = { latitude: 7.448, longitude: 125.804 };
    const radians = Math.PI / 180;
    const deltaLatitude = (location.latitude - center.latitude) * radians;
    const deltaLongitude = (location.longitude - center.longitude) * radians;
    const a = Math.sin(deltaLatitude / 2) ** 2
      + Math.cos(center.latitude * radians) * Math.cos(location.latitude * radians) * Math.sin(deltaLongitude / 2) ** 2;
    const distanceKm = 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return distanceKm <= 20;
  }
}
