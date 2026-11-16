import { Component, DestroyRef, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialPriceService } from '../../services/material-price.service';
import { DataTableComponent, TableColumn, LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { MaterialPrice, MaterialPriceFormData, Junkshop, Material } from '../../models/material-price.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../../environments/environment';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';
import { Observable, Subject, Subscription, debounceTime, distinctUntilChanged, map, of, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MaterialService } from '../../../material-management/services/material.service';
import { PaginatedResponse } from '../../../../../shared/models/api-response.model';
import { Material as AdminMaterial } from '../../../material-management/model/material.model';
import { MaterialCategory } from '../../../material-management/model/material-category.model';
import { RealtimeBroadcastService } from '../../../../../core/realtime/realtime-broadcast.service';

@Component({
  selector: 'app-price-managment',
  standalone: true,
  imports: [CommonModule, FormsModule, DecimalPipe, DataTableComponent],
  templateUrl: './price-managment.html',
  styleUrl: './price-managment.css',
})
export class PriceManagment implements OnInit {
  private readonly priceService = inject(MaterialPriceService);
  private readonly materialService = inject(MaterialService);
  private readonly http = inject(HttpClient);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly notificationService = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly realtime = inject(RealtimeBroadcastService);
  private readonly searchInput = new Subject<string>();

  materialPrices = signal<MaterialPrice[]>([]);
  loadingState = signal<LoadingState>('loading');
  errorMessage = signal<string | null>(null);

  tableColumns: TableColumn[] = [
    { header: 'Material', key: 'material', width: '32%' },
    { header: 'Junkshop', key: 'junkshop', width: '21%' },
    { header: 'Price (Min–Max)', key: 'price', width: '18%', align: 'center' },
    { header: 'Observed', key: 'observed_at', width: '16%', align: 'center' },
    { header: 'Actions', key: 'actions', width: '120px', align: 'center' },
  ];
  
  currentPage = signal(1);
  pageSize = signal(10);
  totalItems = signal(0);
  totalPages = computed(() => Math.ceil(this.totalItems() / this.pageSize()));

  searchQuery = signal('');
  junkshopFilter = signal<number | undefined>(undefined);
  verificationFilter = signal<boolean | undefined>(undefined);

  junkshops: Junkshop[] = [];
  materials: AdminMaterial[] = [];
  materialCategories = signal<Array<Pick<MaterialCategory, 'id' | 'name'>>>([]);
  selectedMaterialCategoryId = signal<number | null>(null);
  materialSearchQuery = signal('');
  filteredCategoryMaterials = computed(() => {
    const categoryId = this.selectedMaterialCategoryId();
    const query = this.materialSearchQuery().trim().toLocaleLowerCase();
    if (categoryId === null) return [];
    return this.materials.filter((material) => material.category_id === categoryId
      && (!query || material.name.toLocaleLowerCase().includes(query)));
  });
  preservedExistingMaterial = signal<Material | null>(null);
  private editingPriceMaterial: Material | null = null;
  materialsLoading = signal(false);
  materialsError = signal<string | null>(null);
  private materialsRequest?: Subscription;

  showModal = signal(false);
  modalMode = signal<'add' | 'edit'>('add');
  currentPriceId = signal<number | null>(null);

  formData = signal<MaterialPriceFormData>({
    junkshop_id: null,
    material_id: null,
    min_price: null,
    max_price: null,
    unit: 'kg',
    observed_at: new Date().toISOString().split('T')[0],
    valid_until: null,
    is_verified: true,
  });
  submitting = signal(false);
  formErrors = signal<Record<string, string>>({});

  totalRecords = computed(() => this.totalItems());
  averagePrice = computed(() => {
    const prices = this.materialPrices();
    if (prices.length === 0) return 0;
    const sum = prices.reduce((acc, p) => acc + (p.min_price + p.max_price) / 2, 0);
    return sum / prices.length;
  });
  uniqueMaterials = computed(() => new Set(this.materialPrices().map(p => p.material_id)).size);
  uniqueShops = computed(() => new Set(this.materialPrices().map(p => p.junkshop_id)).size);

  ngOnInit() {
    this.realtime.adminChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((change) => {
      if (change.resource === 'prices') {
        this.loadMaterialPrices();
      } else if (change.resource === 'materials') {
        this.loadMaterials();
      } else if (change.resource === 'junkshops') {
        this.loadJunkshops();
        this.loadMaterialPrices();
      }
    });
    this.destroyRef.onDestroy(() => this.materialsRequest?.unsubscribe());
    this.searchInput
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.currentPage.set(1);
        this.loadMaterialPrices();
      });
    this.loadData();
  }

  loadData() {
    this.loadMaterialPrices();
    this.loadJunkshops();
  }

  loadMaterialPrices() {
    this.loadingState.set('loading');
    this.priceService.getMaterialPrices({
      page: this.currentPage(),
      per_page: this.pageSize(),
      junkshop_id: this.junkshopFilter(),
      is_verified: this.verificationFilter(),
      search: this.searchQuery() || undefined,
    }).subscribe({
      next: (res) => {
        this.materialPrices.set(res.data);
        this.totalItems.set(res.meta?.total || 0);
        this.loadingState.set('success');
        this.errorMessage.set(null);
      },
      error: () => {
        this.loadingState.set('error');
        this.errorMessage.set('Failed to load price records.');
      }
    });
  }

  loadJunkshops() {
    this.http.get<any>(`${environment.apiUrl}/admin/junkshops`).subscribe(res => {
      this.junkshops = Array.isArray(res) ? res : (res.data || []);
    });
  }

  private loadMaterials() {
    this.materialsRequest?.unsubscribe();
    this.materials = [];
    this.materialsError.set(null);
    this.materialsLoading.set(true);

    this.materialsRequest = this.fetchMaterialPages().subscribe({
      next: (materials) => {
        this.materials = materials.filter((material) => material.is_active);
        this.materialCategories.set(Array.from(new Map(this.materials
          .filter((material) => material.category_id !== null && material.category)
          .map((material) => [material.category_id!, { id: material.category_id!, name: material.category! }])).values())
          .sort((a, b) => a.name.localeCompare(b.name)));
        const selected = this.materials.find((material) => material.id === this.formData().material_id);
        if (selected) this.selectedMaterialCategoryId.set(selected.category_id);
        this.preservedExistingMaterial.set(
          this.editingPriceMaterial && !this.materials.some((material) => material.id === this.editingPriceMaterial?.id)
            ? this.editingPriceMaterial
            : null,
        );
        this.materialsLoading.set(false);
      },
      error: () => {
        this.materialsLoading.set(false);
        this.materialsError.set('Failed to load materials. Please try again.');
        this.preservedExistingMaterial.set(this.editingPriceMaterial);
      },
    });
  }

  private fetchMaterialPages(page = 1): Observable<AdminMaterial[]> {
    return this.materialService.getMaterials({ is_active: true, page, per_page: 50 }).pipe(
      switchMap((response: PaginatedResponse<AdminMaterial>) => {
        const current = response.data ?? [];
        const lastPage = response.meta?.last_page ?? page;
        return page < lastPage
          ? this.fetchMaterialPages(page + 1).pipe(map((next) => [...current, ...next]))
          : of(current);
      }),
    );
  }

  refreshMaterials() {
    this.loadMaterials();
  }

  onSearchChange(query: string) {
    this.searchQuery.set(query);
    this.searchInput.next(query);
  }

  onJunkshopFilterChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.junkshopFilter.set(value ? parseInt(value) : undefined);
    this.currentPage.set(1);
    this.loadMaterialPrices();
  }

  onVerificationFilterChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.verificationFilter.set(value === '' ? undefined : value === 'true');
    this.currentPage.set(1);
    this.loadMaterialPrices();
  }

  onPageChange(page: number) {
    this.currentPage.set(page);
    this.loadMaterialPrices();
  }

  onPageSizeChange(size: number) {
    this.pageSize.set(size);
    this.currentPage.set(1);
    this.loadMaterialPrices();
  }

  openAddModal() {
    this.editingPriceMaterial = null;
    this.preservedExistingMaterial.set(null);
    this.loadMaterials();
    this.selectedMaterialCategoryId.set(null);
    this.materialSearchQuery.set('');
    this.modalMode.set('add');
    this.currentPriceId.set(null);
    this.formData.set({
      junkshop_id: null,
      material_id: null,
      min_price: null,
      max_price: null,
      unit: 'kg',
      observed_at: new Date().toISOString().split('T')[0],
      valid_until: null,
      is_verified: true,
    });
    this.formErrors.set({});
    this.showModal.set(true);
  }

  openEditModal(price: MaterialPrice) {
    this.editingPriceMaterial = price.material
      ? { ...price.material, category: null, is_active: price.material.is_active ?? false }
      : { id: price.material_id, name: 'Current material', slug: '', category: null, is_active: false };
    this.preservedExistingMaterial.set(this.editingPriceMaterial);
    this.loadMaterials();
    this.selectedMaterialCategoryId.set(null);
    this.materialSearchQuery.set('');
    this.modalMode.set('edit');
    this.currentPriceId.set(price.id);
    this.formData.set({
      junkshop_id: price.junkshop_id,
      material_id: price.material_id,
      min_price: price.min_price,
      max_price: price.max_price,
      unit: price.unit,
      observed_at: price.observed_at ? price.observed_at.split('T')[0] : new Date().toISOString().split('T')[0],
      valid_until: price.valid_until ? price.valid_until.split('T')[0] : null,
      is_verified: price.is_verified,
    });
    this.formErrors.set({});
    this.showModal.set(true);
  }

  onMaterialCategoryChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedMaterialCategoryId.set(value ? Number(value) : null);
    this.materialSearchQuery.set('');
    this.formData.update((form) => ({ ...form, material_id: null }));
    this.formErrors.update((errors) => ({ ...errors, material_id: '' }));
  }

  selectPriceMaterial(materialId: number) {
    this.formData.update((form) => ({ ...form, material_id: materialId }));
    this.formErrors.update((errors) => ({ ...errors, material_id: '' }));
  }

  closeModal() {
    this.materialsRequest?.unsubscribe();
    this.materialsLoading.set(false);
    this.showModal.set(false);
    this.formErrors.set({});
    this.editingPriceMaterial = null;
    this.preservedExistingMaterial.set(null);
  }

  submitForm() {
    if (this.submitting()) return;
    this.formErrors.set({});

    const isAdd = this.modalMode() === 'add';
    const id = this.currentPriceId();

    const selectedMaterialValue = this.formData().material_id;
    const selectedMaterialId = selectedMaterialValue === null || selectedMaterialValue === undefined
      ? null
      : Number(selectedMaterialValue);
    if (selectedMaterialId !== null && Number.isInteger(selectedMaterialId)) {
      this.formData.update((form) => ({ ...form, material_id: selectedMaterialId }));
    }
    const selectedMaterialIsActive = this.materials.some((material) => material.id === selectedMaterialId && material.is_active);
    const selectedMaterialIsExisting = !isAdd && this.editingPriceMaterial?.id === selectedMaterialId;
    if (this.materialsLoading() || selectedMaterialId === null || !Number.isInteger(selectedMaterialId) || (!selectedMaterialIsActive && !selectedMaterialIsExisting)) {
      this.formErrors.set({ material_id: 'Select an active material.' });
      return;
    }

    if (isAdd) {
      this.confirmationService
        .confirm({
          title: 'Confirm Add Price Record?',
          message: 'Are you sure you want to add this buying price record?',
          confirmText: 'Confirm Add',
          cancelText: 'Cancel',
          type: 'success',
        })
        .subscribe((confirmed) => {
          if (confirmed) this.savePriceRecord(isAdd, id);
        });
      return;
    }

    this.savePriceRecord(isAdd, id);
  }

  private savePriceRecord(isAdd: boolean, id: number | null) {
    if (this.submitting()) return;
    this.submitting.set(true);

    const obs = isAdd 
      ? this.priceService.create(this.formData())
      : this.priceService.update(id || 0, this.formData());

    obs.subscribe({
      next: () => {
        this.submitting.set(false);
        this.closeModal();
        this.loadMaterialPrices();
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

  deletePriceRecord(price: MaterialPrice) {
    if (!price.is_verified) {
      return;
    }

    this.confirmationService
      .confirm({
        title: 'Deactivate Price Record',
        message: 'Are you sure you want to deactivate this price record?',
        confirmText: 'Deactivate',
        cancelText: 'Cancel',
        type: 'warning',
      })
      .subscribe((confirmed) => {
        if (!confirmed) return;

        this.confirmationService.setLoading(true);
        this.priceService.delete(price.id).subscribe({
          next: () => {
            this.confirmationService.setLoading(false);
            this.notificationService.success('Price record deactivated successfully');
            this.loadMaterialPrices();
          },
          error: (err) => {
            this.confirmationService.setLoading(false);
            this.notificationService.error(err?.error?.message || 'Failed to deactivate price record.');
          },
        });
      });
  }

  formatPrice(price: number) {
    return price.toFixed(2);
  }

  formatDate(date: string) {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  }
}
