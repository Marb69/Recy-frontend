import { Component, DestroyRef, ElementRef, inject, OnInit, signal, computed, ViewChild } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { JunkshopManagementService } from '../../services/junkshop-management.service';
import { Junkshop, JunkshopFormData, JunkshopSummary } from '../../models/junkshop.model';
import { DataTableComponent, LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';
import * as L from 'leaflet';
import { MaterialService } from '../../../material-management/services/material.service';
import { Material as AdminMaterial } from '../../../material-management/model/material.model';
import { MaterialCategory } from '../../../material-management/model/material-category.model';
import { Observable, Subscription, map, of, switchMap } from 'rxjs';
import { PaginatedResponse } from '../../../../../shared/models/api-response.model';
import { AcceptedMaterial } from '../../models/junkshop.model';
import { RealtimeBroadcastService } from '../../../../../core/realtime/realtime-broadcast.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

const TAGUM_CITY_CENTER: L.LatLngExpression = [7.448, 125.804];

// Accepts 09XXXXXXXXX (11 digits) or +639XXXXXXXXX (13 characters).
const PHILIPPINE_MOBILE_NUMBER_PATTERN = /^(09\d{9}|\+639\d{9})$/;
const INVALID_PHILIPPINE_MOBILE_NUMBER_MESSAGE = 'Please enter a valid Philippine mobile number.';

@Component({
  selector: 'app-junkshop-management',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTableComponent, StatusBadgeComponent],
  templateUrl: './junkshop-management.html',
  styleUrl: './junkshop-management.css',
})
export class JunkshopManagement implements OnInit {
  readonly sharedOpeningTime = signal('08:00');
  readonly sharedClosingTime = signal('17:00');
  readonly scheduleDirty = signal(false);
  readonly operatingSchedulePreview = computed(() => this.buildOperatingHoursPreview());
  @ViewChild('locationMap')
  set locationMap(element: ElementRef<HTMLDivElement> | undefined) {
    if (element) {
      queueMicrotask(() => this.initializeLocationMap(element.nativeElement));
    } else {
      this.destroyLocationMap();
    }
  }

  private readonly junkshopService = inject(JunkshopManagementService);
  private readonly materialService = inject(MaterialService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly realtime = inject(RealtimeBroadcastService);
  private readonly http = inject(HttpClient);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly notificationService = inject(NotificationService);

  junkshops = signal<Junkshop[]>([]);
  loadingState = signal<LoadingState>('loading');
  errorMessage = signal<string | null>(null);

  currentPage = signal(1);
  pageSize = signal(10);
  totalItems = signal(0);
  totalPages = computed(() => Math.ceil(this.totalItems() / this.pageSize()));

  searchQuery = signal('');
  statusFilter = signal<boolean | undefined>(undefined); // true = active, false = inactive

  summary = signal<JunkshopSummary>({
    total: 0,
    active: 0,
  });

  availableMaterials = signal<AdminMaterial[]>([]);
  materialCategories = signal<Array<Pick<MaterialCategory, 'id' | 'name'>>>([]);
  selectedMaterialCategoryId = signal<number | null>(null);
  materialSearchQuery = signal('');
  filteredCategoryMaterials = computed(() => {
    const categoryId = this.selectedMaterialCategoryId();
    const query = this.materialSearchQuery().trim().toLocaleLowerCase();
    if (categoryId === null) {
      return [];
    }

    return this.availableMaterials().filter((material) =>
      material.category_id === categoryId
      && (!query || material.name.toLocaleLowerCase().includes(query))
    );
  });
  preservedInactiveMaterials = signal<AcceptedMaterial[]>([]);
  materialsLoading = signal(false);
  materialsError = signal<string | null>(null);
  private materialsRequest?: Subscription;

  showModal = signal(false);
  modalMode = signal<'add' | 'edit'>('add');
  currentJunkshopId = signal<number | null>(null);

  formData = signal<JunkshopFormData>({
    name: '',
    address: '',
    barangay: '',
    latitude: null,
    longitude: null,
    phone: '',
    operating_hours: '',
    notes: '',
    is_active: true,
    accepted_material_ids: [],
  });

  submitting = signal(false);
  formErrors = signal<Record<string, string>>({});
  locationSearchQuery = signal('');
  locationSearchLoading = signal(false);
  locationSearchError = signal('');

  private locationMapInstance?: L.Map;
  private locationMarker?: L.Marker;

  tableColumns = [
    { header: 'Junkshop & Location', key: 'name', width: '28%' },
    { header: 'Contact Number', key: 'phone', width: '14%' },
    { header: 'Accepted Materials', key: 'materials', width: '22%' },
    { header: 'Operating Hours', key: 'hours', width: '14%' },
    { header: 'Status', key: 'status', width: '12%' },
    { header: 'Actions', key: 'actions', width: '100px', align: 'center' as const },
  ];

  inactiveShopsCount = computed(() => this.summary().total - this.summary().active);

  ngOnInit() {
    this.realtime.adminChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((change) => {
      if (change.resource === 'junkshops') {
        this.loadJunkshops();
      } else if (change.resource === 'materials') {
        this.loadAvailableMaterials();
      }
    });
    this.destroyRef.onDestroy(() => this.materialsRequest?.unsubscribe());
    this.loadData();
  }

  loadData() {
    this.loadJunkshops();
  }

  loadJunkshops() {
    this.loadingState.set('loading');
    this.junkshopService.getJunkshops({
      page: this.currentPage(),
      per_page: this.pageSize(),
      search: this.searchQuery() || undefined,
      is_active: this.statusFilter(),
    }).subscribe({
      next: (res) => {
        this.junkshops.set(res.data);
        this.totalItems.set(res.meta?.total || res.data.length);
        if (res.summary) {
          this.summary.set(res.summary);
        }
        this.loadingState.set('success');
        this.errorMessage.set(null);
      },
      error: (err) => {
        this.loadingState.set('error');
        this.errorMessage.set(err.error?.message || 'Failed to load junkshops.');
      }
    });
  }

  loadAvailableMaterials() {
    this.materialsRequest?.unsubscribe();
    this.availableMaterials.set([]);
    this.materialsError.set(null);
    this.materialsLoading.set(true);
    this.materialsRequest = this.fetchActiveMaterialPages().subscribe({
      next: (materials) => {
        const activeMaterials = materials.filter((material) => material.is_active);
        this.availableMaterials.set(activeMaterials);
        const categories = new Map<number, Pick<MaterialCategory, 'id' | 'name'>>();
        activeMaterials.forEach((material) => {
          if (material.category_id && material.category) {
            categories.set(material.category_id, {
              id: material.category_id,
              name: material.category,
            });
          }
        });
        this.materialCategories.set([...categories.values()].sort((first, second) => first.name.localeCompare(second.name)));
        const selectedCategoryId = this.selectedMaterialCategoryId();
        if (selectedCategoryId !== null && !categories.has(selectedCategoryId)) {
          this.selectedMaterialCategoryId.set(null);
          this.materialSearchQuery.set('');
        }
        this.selectExistingMaterialCategory();
        this.materialsLoading.set(false);
      },
      error: () => {
        this.materialsLoading.set(false);
        this.materialsError.set('Failed to load active materials. Please try again.');
      },
    });
  }

  private selectExistingMaterialCategory(): void {
    if (this.selectedMaterialCategoryId() !== null) {
      return;
    }

    const firstSelectedMaterial = this.availableMaterials().find((material) =>
      this.isMaterialSelected(material.id)
    );
    if (firstSelectedMaterial?.category_id) {
      this.selectedMaterialCategoryId.set(firstSelectedMaterial.category_id);
    }
  }

  onMaterialCategoryChange(categoryId: number | null): void {
    this.selectedMaterialCategoryId.set(categoryId);
    this.materialSearchQuery.set('');
  }

  private fetchActiveMaterialPages(page = 1): Observable<AdminMaterial[]> {
    return this.materialService.getMaterials({ is_active: true, page, per_page: 50 }).pipe(
      switchMap((response: PaginatedResponse<AdminMaterial>) => {
        const current = response.data ?? [];
        const lastPage = response.meta?.last_page ?? page;
        return page < lastPage
          ? this.fetchActiveMaterialPages(page + 1).pipe(map((next) => [...current, ...next]))
          : of(current);
      }),
    );
  }

  onSearchInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    this.currentPage.set(1);
    this.loadJunkshops();
  }

  onStatusFilterChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'active') {
      this.statusFilter.set(true);
    } else if (value === 'inactive') {
      this.statusFilter.set(false);
    } else {
      this.statusFilter.set(undefined);
    }
    this.currentPage.set(1);
    this.loadJunkshops();
  }

  onPageChange(page: number) {
    this.currentPage.set(page);
    this.loadJunkshops();
  }

  onPageSizeChange(size: number) {
    this.pageSize.set(size);
    this.currentPage.set(1);
    this.loadJunkshops();
  }

  openAddModal() {
    this.preservedInactiveMaterials.set([]);
    this.selectedMaterialCategoryId.set(null);
    this.materialSearchQuery.set('');
    this.modalMode.set('add');
    this.currentJunkshopId.set(null);
    this.formData.set({
      name: '',
      address: '',
      barangay: '',
      latitude: null,
      longitude: null,
      phone: '',
      operating_hours: '',
      notes: '',
      is_active: true,
      accepted_material_ids: [],
    });
    this.formErrors.set({});
    this.sharedOpeningTime.set('08:00');
    this.sharedClosingTime.set('17:00');
    this.scheduleDirty.set(true);
    this.showModal.set(true);
    this.loadAvailableMaterials();
  }

  openEditModal(shop: Junkshop) {
    this.preservedInactiveMaterials.set((shop.accepted_materials ?? []).filter((material) => !material.is_active && material.is_accepted));
    this.selectedMaterialCategoryId.set(null);
    this.materialSearchQuery.set('');
    this.modalMode.set('edit');
    this.currentJunkshopId.set(shop.id);
    const acceptedIds = shop.accepted_materials ? shop.accepted_materials.map(m => m.id) : [];
    this.formData.set({
      name: shop.name,
      address: shop.address,
      barangay: shop.barangay || '',
      latitude: shop.latitude,
      longitude: shop.longitude,
      phone: shop.phone || '',
      operating_hours: shop.operating_hours || '',
      notes: shop.notes || '',
      is_active: shop.is_active,
      accepted_material_ids: acceptedIds,
    });
    this.initializeOperatingSchedule(shop.operating_hours || '');
    this.formErrors.set({});
    this.showModal.set(true);
    this.loadAvailableMaterials();
  }

  closeModal() {
    this.materialsRequest?.unsubscribe();
    this.materialsLoading.set(false);
    this.showModal.set(false);
    this.formErrors.set({});
    this.locationSearchQuery.set('');
    this.locationSearchError.set('');
  }

  toggleMaterialSelection(materialId: number) {
    if (!this.availableMaterials().some((material) => material.id === materialId && material.is_active)) return;
    const currentIds = this.formData().accepted_material_ids || [];
    if (currentIds.includes(materialId)) {
      this.formData.update(f => ({
        ...f,
        accepted_material_ids: currentIds.filter(id => id !== materialId)
      }));
    } else {
      this.formData.update(f => ({
        ...f,
        accepted_material_ids: [...currentIds, materialId]
      }));
    }
  }

  isMaterialSelected(materialId: number): boolean {
    return (this.formData().accepted_material_ids || []).includes(materialId);
  }

  onPhoneChange(rawValue: string): void {
    const phone = this.sanitizePhoneNumber(rawValue);
    this.formData.update((form) => ({ ...form, phone }));
    this.applyPhoneValidation(phone);
  }

  // Keeps only digits with an optional leading + sign.
  private sanitizePhoneNumber(value: string): string {
    const hasLeadingPlusSign = value.trimStart().startsWith('+');
    const digits = value.replace(/\D/g, '');
    return hasLeadingPlusSign ? `+${digits}` : digits;
  }

  private getPhoneValidationError(value: string | null | undefined): string | null {
    const phone = (value ?? '').trim();
    if (phone === '') return null;
    return PHILIPPINE_MOBILE_NUMBER_PATTERN.test(phone)
      ? null
      : INVALID_PHILIPPINE_MOBILE_NUMBER_MESSAGE;
  }

  // Clears or sets the phone error in form state and returns the active message.
  private applyPhoneValidation(value: string | null | undefined): string | null {
    const phoneError = this.getPhoneValidationError(value);
    this.formErrors.update((errors) => {
      const { phone: _existingPhoneError, ...remaining } = errors;
      return phoneError ? { ...remaining, phone: phoneError } : remaining;
    });
    return phoneError;
  }

  submitForm() {
    if (this.submitting()) return;

    const currentPhone = this.formData().phone ?? '';
    const trimmedPhone = currentPhone.trim();
    if (trimmedPhone !== currentPhone) {
      this.formData.update((form) => ({ ...form, phone: trimmedPhone }));
    }
    if (this.applyPhoneValidation(trimmedPhone)) return;

    if (this.scheduleDirty()) {
      const scheduleError = this.validateOperatingSchedule();
      if (scheduleError) {
        this.formErrors.set({ ...this.formErrors(), operating_hours: scheduleError });
        return;
      }
    }
    const isAdd = this.modalMode() === 'add';
    const id = this.currentJunkshopId();
    const form = this.formData();
    const selectableIds = new Set(this.availableMaterials().filter((material) => material.is_active).map((material) => material.id));
    const preservedIds = new Set(this.preservedInactiveMaterials().map((material) => material.id));
    if (this.materialsLoading() || this.materialsError() || (form.accepted_material_ids ?? []).some((materialId) => {
      const isPreservedInactiveSelection = !isAdd && preservedIds.has(materialId);
      return !selectableIds.has(materialId) && !isPreservedInactiveSelection;
    })) {
      this.formErrors.set({ accepted_material_ids: this.materialsError() || 'Wait for active materials to load and review the accepted materials.' });
      return;
    }
    const data = { ...form, operating_hours: this.scheduleDirty() ? this.serializeOperatingSchedule() : form.operating_hours, accepted_material_ids: [...(form.accepted_material_ids || [])] };
    const existingShop = !isAdd ? this.junkshops().find((shop) => shop.id === id) : undefined;
    const statusChanged = !!existingShop && existingShop.is_active !== data.is_active;

    if (statusChanged && existingShop) {
      this.confirmationService.confirm({
        title: data.is_active ? 'Activate Junkshop' : 'Deactivate Junkshop',
        message: data.is_active
          ? `Are you sure you want to activate ${existingShop.name}? It will appear in the public Find Junkshop feature.`
          : `Are you sure you want to deactivate ${existingShop.name}? It will be hidden from the public Find Junkshop feature.`,
        confirmText: data.is_active ? 'Activate' : 'Deactivate',
        cancelText: 'Cancel',
        type: data.is_active ? 'info' : 'warning',
      }).subscribe((confirmed) => {
        if (confirmed) this.saveJunkshop(data, isAdd, id, statusChanged, existingShop.name);
      });
      return;
    }

    if (isAdd) {
      this.confirmationService
        .confirm({
          title: 'Confirm Add Junkshop?',
          message: 'Are you sure you want to add this junkshop?',
          confirmText: 'Confirm Add',
          cancelText: 'Cancel',
          type: 'success',
        })
        .subscribe((confirmed) => {
          if (confirmed) this.saveJunkshop(data, isAdd, id, false);
        });
      return;
    }

    this.saveJunkshop(data, isAdd, id, false, existingShop?.name);
  }

  updateSharedTime(field: 'opening' | 'closing', value: string): void {
    this.scheduleDirty.set(true);
    if (field === 'opening') this.sharedOpeningTime.set(value);
    else this.sharedClosingTime.set(value);
    this.formErrors.update(({ operating_hours, ...errors }) => errors);
  }

  private validateOperatingSchedule(): string | null {
    if (!this.sharedOpeningTime() || !this.sharedClosingTime()) return 'Choose both opening and closing times.';
    if (this.sharedClosingTime() <= this.sharedOpeningTime()) return 'Closing time must be later than opening time.';
    return null;
  }

  private initializeOperatingSchedule(hours: string): void {
    this.sharedOpeningTime.set('08:00');
    this.sharedClosingTime.set('17:00');
    const structured = hours.match(/(?:Hours:\s*)?(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/i);
    if (structured) {
      this.sharedOpeningTime.set(structured[1].padStart(5, '0'));
      this.sharedClosingTime.set(structured[2].padStart(5, '0'));
    }
    this.scheduleDirty.set(true);
  }

  private serializeOperatingSchedule(): string {
    return `Days: Monday–Saturday; Hours: ${this.sharedOpeningTime()}–${this.sharedClosingTime()}; Sunday: Closed`;
  }

  private buildOperatingHoursPreview(): string {
    const formatTime = (value: string): string => {
      const [hours, minutes] = value.split(':').map(Number);
      return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${hours >= 12 ? 'PM' : 'AM'}`;
    };
    return `Monday – Saturday\n${formatTime(this.sharedOpeningTime())} – ${formatTime(this.sharedClosingTime())}\nSunday: Closed`;
  }

  onLocationSearchInput(event: Event): void {
    this.locationSearchQuery.set((event.target as HTMLInputElement).value);
    this.locationSearchError.set('');
  }

  searchLocation(): void {
    const query = this.locationSearchQuery().trim();
    if (!query || this.locationSearchLoading()) return;

    this.locationSearchLoading.set(true);
    this.locationSearchError.set('');
    this.http.get<Array<{ lat: string; lon: string }>>('https://nominatim.openstreetmap.org/search', {
      params: { q: `${query}, Tagum City, Davao del Norte, Philippines`, format: 'jsonv2', limit: '1' },
    }).subscribe({
      next: (results) => {
        this.locationSearchLoading.set(false);
        const result = results[0];
        if (!result) {
          this.locationSearchError.set('No matching location found. Try another search.');
          return;
        }
        this.setSelectedLocation(Number(result.lat), Number(result.lon), true);
      },
      error: () => {
        this.locationSearchLoading.set(false);
        this.locationSearchError.set('Location search is unavailable. You can still select a point on the map.');
      },
    });
  }

  private initializeLocationMap(host: HTMLDivElement): void {
    if (!this.showModal() || this.locationMapInstance) return;

    const { latitude, longitude } = this.formData();
    const hasLocation = latitude !== null && latitude !== undefined && longitude !== null && longitude !== undefined
      && Number.isFinite(Number(latitude)) && Number.isFinite(Number(longitude));
    const center: L.LatLngExpression = hasLocation ? [Number(latitude), Number(longitude)] : TAGUM_CITY_CENTER;

    this.locationMapInstance = L.map(host, { center, zoom: hasLocation ? 15 : 13 });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.locationMapInstance);
    this.locationMapInstance.on('click', (event: L.LeafletMouseEvent) => {
      this.setSelectedLocation(event.latlng.lat, event.latlng.lng);
    });

    if (hasLocation) this.setSelectedLocation(Number(latitude), Number(longitude));
    setTimeout(() => this.locationMapInstance?.invalidateSize(), 0);
  }

  private setSelectedLocation(latitude: number, longitude: number, center = false): void {
    this.formData.update((form) => ({ ...form, latitude, longitude }));
    this.syncLocationMarker(latitude, longitude, center);
  }

  private syncLocationMarker(latitude: number, longitude: number, center = false): void {
    const position: L.LatLngExpression = [latitude, longitude];
    if (this.locationMarker) {
      this.locationMarker.setLatLng(position);
    } else if (this.locationMapInstance) {
      this.locationMarker = L.marker(position, { draggable: true }).addTo(this.locationMapInstance);
      this.locationMarker.on('dragend', () => {
        const selected = this.locationMarker?.getLatLng();
        if (selected) this.setSelectedLocation(selected.lat, selected.lng);
      });
    }
    if (center) this.locationMapInstance?.setView(position, 16);
  }

  private destroyLocationMap(): void {
    this.locationMapInstance?.remove();
    this.locationMapInstance = undefined;
    this.locationMarker = undefined;
  }

  private saveJunkshop(data: JunkshopFormData, isAdd: boolean, id: number | null, statusChanged: boolean, shopName?: string) {
    if (this.submitting()) return;
    this.submitting.set(true);
    this.formErrors.set({});
    const obs = isAdd
      ? this.junkshopService.create(data)
      : this.junkshopService.update(id || 0, data);

    obs.subscribe({
      next: () => {
        this.submitting.set(false);
        if (statusChanged) this.notificationService.success(`Junkshop "${shopName}" ${data.is_active ? 'activated' : 'deactivated'} successfully`);
        this.closeModal();
        this.loadJunkshops();
      },
      error: (err) => {
        this.submitting.set(false);
        if (err.error?.errors) {
          this.formErrors.set(err.error.errors);
        } else {
          this.formErrors.set({ _general: err.error?.message || 'An error occurred while saving.' });
        }
      }
    });
  }

  setJunkshopInactive(shop: Junkshop): void {
    if (!shop.is_active) return;
    this.confirmationService.confirm({
      title: 'Deactivate Junkshop',
      message: `Are you sure you want to deactivate ${shop.name}? It will be hidden from the public Find Junkshop feature.`,
      confirmText: 'Deactivate',
      cancelText: 'Cancel',
      type: 'warning',
    }).subscribe((confirmed) => {
      if (!confirmed) return;
      this.confirmationService.setLoading(true);
      this.junkshopService.update(shop.id, { is_active: false }).subscribe({
        next: (response) => {
          this.confirmationService.setLoading(false);
          const updatedShop = response.data ?? { ...shop, is_active: false };
          this.junkshops.update((items) => items.map((item) => item.id === shop.id ? updatedShop : item));
          this.summary.update((summary) => ({ ...summary, active: Math.max(0, summary.active - 1) }));
          this.notificationService.success(`Junkshop "${shop.name}" deactivated successfully`);
        },
        error: (err) => {
          this.confirmationService.setLoading(false);
          this.notificationService.error(err.error?.message || 'Failed to deactivate junkshop.');
        },
      });
    });
  }

}
