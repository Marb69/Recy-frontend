import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialPriceService } from '../../services/material-price.service';
import { DataTableComponent, TableColumn, LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { MaterialPrice, MaterialPriceFormData, Junkshop, Material } from '../../models/material-price.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../../environments/environment';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';

@Component({
  selector: 'app-price-managment',
  standalone: true,
  imports: [CommonModule, FormsModule, DecimalPipe, DataTableComponent],
  templateUrl: './price-managment.html',
  styleUrl: './price-managment.css',
})
export class PriceManagment implements OnInit {
  private readonly priceService = inject(MaterialPriceService);
  private readonly http = inject(HttpClient);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly notificationService = inject(NotificationService);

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
  materials: Material[] = [];

  showModal = signal(false);
  modalMode = signal<'add' | 'edit'>('add');
  currentPriceId = signal<number | null>(null);

  formData = signal<MaterialPriceFormData>({
    junkshop_id: null,
    material_id: null,
    min_price: null,
    max_price: null,
    unit: 'kg',
    source: '',
    observed_at: new Date().toISOString().split('T')[0],
    valid_until: null,
    is_verified: false,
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
    this.loadData();
  }

  loadData() {
    this.loadMaterialPrices();
    this.loadJunkshops();
    this.loadMaterials();
  }

  loadMaterialPrices() {
    this.loadingState.set('loading');
    this.priceService.getMaterialPrices({
      page: this.currentPage(),
      per_page: this.pageSize(),
      junkshop_id: this.junkshopFilter(),
      is_verified: this.verificationFilter(),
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

  loadMaterials() {
    this.http.get<any>(`${environment.apiUrl}/admin/materials`).subscribe(res => {
      this.materials = Array.isArray(res) ? res : (res.data || []);
    });
  }

  onSearchChange(query: string) {
    this.searchQuery.set(query);
    this.currentPage.set(1);
    this.loadMaterialPrices();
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
    this.modalMode.set('add');
    this.currentPriceId.set(null);
    this.formData.set({
      junkshop_id: null,
      material_id: null,
      min_price: null,
      max_price: null,
      unit: 'kg',
      source: '',
      observed_at: new Date().toISOString().split('T')[0],
      valid_until: null,
      is_verified: false,
    });
    this.formErrors.set({});
    this.showModal.set(true);
  }

  openEditModal(price: MaterialPrice) {
    this.modalMode.set('edit');
    this.currentPriceId.set(price.id);
    this.formData.set({
      junkshop_id: price.junkshop_id,
      material_id: price.material_id,
      min_price: price.min_price,
      max_price: price.max_price,
      unit: price.unit,
      source: price.source,
      observed_at: price.observed_at ? price.observed_at.split('T')[0] : new Date().toISOString().split('T')[0],
      valid_until: price.valid_until ? price.valid_until.split('T')[0] : null,
      is_verified: price.is_verified,
    });
    this.formErrors.set({});
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.formErrors.set({});
  }

  submitForm() {
    if (this.submitting()) return;
    this.formErrors.set({});

    const isAdd = this.modalMode() === 'add';
    const id = this.currentPriceId();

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
