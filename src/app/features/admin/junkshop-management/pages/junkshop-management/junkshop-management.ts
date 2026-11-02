import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../../environments/environment';
import { JunkshopManagementService } from '../../services/junkshop-management.service';
import { Junkshop, JunkshopFormData, JunkshopSummary } from '../../models/junkshop.model';
import { DataTableComponent, LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';

@Component({
  selector: 'app-junkshop-management',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTableComponent],
  templateUrl: './junkshop-management.html',
  styleUrl: './junkshop-management.css',
})
export class JunkshopManagement implements OnInit {
  private readonly junkshopService = inject(JunkshopManagementService);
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
  verificationFilter = signal<boolean | undefined>(undefined); // true = verified, false = unverified

  summary = signal<JunkshopSummary>({
    total: 0,
    active: 0,
    verified: 0,
  });

  availableMaterials = signal<any[]>([]);

  showModal = signal(false);
  modalMode = signal<'add' | 'edit'>('add');
  currentJunkshopId = signal<number | null>(null);

  formData = signal<JunkshopFormData>({
    name: '',
    address: '',
    barangay: '',
    phone: '',
    operating_hours: '',
    notes: '',
    is_verified: false,
    is_active: true,
    accepted_material_ids: [],
  });

  submitting = signal(false);
  formErrors = signal<Record<string, string>>({});

  tableColumns = [
    { header: 'Junkshop & Location', key: 'name', width: '28%' },
    { header: 'Contact Number', key: 'phone', width: '14%' },
    { header: 'Accepted Materials', key: 'materials', width: '22%' },
    { header: 'Operating Hours', key: 'hours', width: '14%' },
    { header: 'Status', key: 'status', width: '12%' },
    { header: 'Actions', key: 'actions', width: '120px', align: 'center' as const },
  ];

  inactiveShopsCount = computed(() => this.summary().total - this.summary().active);
  pendingVerificationCount = computed(() => this.summary().total - this.summary().verified);

  ngOnInit() {
    this.loadData();
    this.loadAvailableMaterials();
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
      is_verified: this.verificationFilter(),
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
    this.http.get<any>(`${environment.apiUrl}/admin/materials`).subscribe({
      next: (res) => {
        this.availableMaterials.set(Array.isArray(res) ? res : (res.data || []));
      }
    });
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

  onVerificationFilterChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'verified') {
      this.verificationFilter.set(true);
    } else if (value === 'pending') {
      this.verificationFilter.set(false);
    } else {
      this.verificationFilter.set(undefined);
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
    this.modalMode.set('add');
    this.currentJunkshopId.set(null);
    this.formData.set({
      name: '',
      address: '',
      barangay: '',
      phone: '',
      operating_hours: '',
      notes: '',
      is_verified: false,
      is_active: true,
      accepted_material_ids: [],
    });
    this.formErrors.set({});
    this.showModal.set(true);
  }

  openEditModal(shop: Junkshop) {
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
      is_verified: shop.is_verified,
      is_active: shop.is_active,
      accepted_material_ids: acceptedIds,
    });
    this.formErrors.set({});
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.formErrors.set({});
  }

  toggleMaterialSelection(materialId: number) {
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

  submitForm() {
    this.submitting.set(true);
    this.formErrors.set({});

    const isAdd = this.modalMode() === 'add';
    const id = this.currentJunkshopId();

    const obs = isAdd
      ? this.junkshopService.create(this.formData())
      : this.junkshopService.update(id || 0, this.formData());

    obs.subscribe({
      next: () => {
        this.submitting.set(false);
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

  deleteJunkshop(shop: Junkshop) {
    if (!shop.is_active) {
      return;
    }

    this.confirmationService
      .confirm({
        title: 'Deactivate Junkshop',
        message: `Are you sure you want to deactivate ${shop.name}?`,
        confirmText: 'Deactivate',
        cancelText: 'Cancel',
        type: 'warning',
      })
      .subscribe((confirmed) => {
        if (!confirmed) return;

        this.confirmationService.setLoading(true);
        this.junkshopService.delete(shop.id).subscribe({
          next: () => {
            this.confirmationService.setLoading(false);
            this.notificationService.success(`Junkshop "${shop.name}" deactivated successfully`);
            this.loadJunkshops();
          },
          error: (err) => {
            this.confirmationService.setLoading(false);
            this.notificationService.error(err.error?.message || 'Failed to deactivate junkshop.');
          },
        });
      });
  }
}
