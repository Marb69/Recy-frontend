import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { JunkshopMap } from '../../components/junkshop-map/junkshop-map';
import { Junkshop, JunkshopMaterial, JunkshopSearchLocation } from '../../models/junkshop.model';
import { FindJunkshopService } from '../../services/find-junkshop.service';

const TAGUM_CITY_CENTER: JunkshopSearchLocation = { latitude: 7.448, longitude: 125.804 };

@Component({
  selector: 'app-find-junkshop',
  imports: [RouterLink, JunkshopMap],
  templateUrl: './find-junkshop.html',
  styleUrl: './find-junkshop.css',
})
export class FindJunkshop implements OnInit {
  @ViewChild(JunkshopMap) private junkshopMap?: JunkshopMap;

  private readonly api = inject(FindJunkshopService);
  private readonly destroyRef = inject(DestroyRef);
  private nearbyRequest?: Subscription;
  private searchLocation = TAGUM_CITY_CENTER;

  readonly materials = signal<JunkshopMaterial[]>([]);
  readonly shops = signal<Junkshop[]>([]);
  readonly selectedMaterialId = signal<number | null>(null);
  readonly materialsLoading = signal(false);
  readonly materialsError = signal('');
  readonly nearbyLoading = signal(false);
  readonly nearbyError = signal('');
  readonly nearbySearched = signal(false);
  readonly locatingUser = signal(false);
  readonly locationMessage = signal('');
  readonly mapPrompt = computed(() => this.selectedMaterialId()
    ? 'Use your location to search around you, or explore verified shops near Tagum City.'
    : 'Select a material above to load verified shops that accept it.');

  ngOnInit(): void {
    this.loadMaterials();
  }

  onMaterialChange(event: Event): void {
    const value = (event.target as HTMLSelectElement | null)?.value ?? '';
    const materialId = Number(value);

    if (!value || !Number.isInteger(materialId) || materialId <= 0) {
      this.selectedMaterialId.set(null);
      this.nearbyRequest?.unsubscribe();
      this.nearbyLoading.set(false);
      this.nearbyError.set('');
      this.nearbySearched.set(false);
      this.shops.set([]);
      return;
    }

    this.selectedMaterialId.set(materialId);
    this.loadNearbyJunkshops();
  }

  useMyLocation(): void {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      this.locationMessage.set('Location is not supported by this browser.');
      return;
    }

    this.locatingUser.set(true);
    this.locationMessage.set('Getting your location…');

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        this.searchLocation = { latitude: coords.latitude, longitude: coords.longitude };
        this.junkshopMap?.showUserLocation([coords.latitude, coords.longitude]);
        this.locationMessage.set('Your location is shown on the map.');
        this.locatingUser.set(false);
        if (this.selectedMaterialId()) this.loadNearbyJunkshops();
      },
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? 'Location permission was denied. Allow location access in your browser settings and try again.'
          : error.code === error.POSITION_UNAVAILABLE
            ? 'Your current location could not be determined. Try again when location services are available.'
            : error.code === error.TIMEOUT
              ? 'Location request timed out. Please try again.'
              : 'Could not get your location. Please try again.';

        this.locationMessage.set(message);
        this.locatingUser.set(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  }

  private loadMaterials(): void {
    this.materialsLoading.set(true);
    this.materialsError.set('');
    this.api.getMaterials()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.materials.set(Array.isArray(response.data)
            ? response.data.filter((material) => Number.isInteger(material.id) && material.id > 0 && Boolean(material.name))
            : []);
          this.materialsLoading.set(false);
        },
        error: (error: unknown) => {
          this.materialsError.set(this.apiErrorMessage(error, 'Materials could not be loaded.'));
          this.materialsLoading.set(false);
        },
      });
  }

  private loadNearbyJunkshops(): void {
    const materialId = this.selectedMaterialId();
    if (!materialId) return;

    this.nearbyRequest?.unsubscribe();
    this.nearbyLoading.set(true);
    this.nearbyError.set('');
    this.nearbySearched.set(true);

    this.nearbyRequest = this.api.getNearbyJunkshops(this.searchLocation, materialId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.shops.set(Array.isArray(response.data) ? response.data : []);
          this.nearbyLoading.set(false);
        },
        error: (error: unknown) => {
          this.shops.set([]);
          this.nearbyError.set(this.apiErrorMessage(error, 'Nearby junkshops could not be loaded.'));
          this.nearbyLoading.set(false);
        },
      });
  }

  private apiErrorMessage(error: unknown, fallback: string): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) return 'Could not reach the RecycLens API. Check your connection and try again.';
      const serverMessage = error.error && typeof error.error.message === 'string'
        ? error.error.message
        : '';
      return serverMessage || fallback;
    }
    return fallback;
  }
}
