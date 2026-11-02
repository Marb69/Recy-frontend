import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialService } from '../../services/material.service';
import { Material, MaterialFormData } from '../../model/material.model';
import { DataTableComponent, TableColumn, LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';

const CATEGORIES = ['Plastic', 'Metal', 'Paper', 'Glass', 'E-Waste', 'Fabric'] as const;
const ACCEPTED_IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

@Component({
  selector: 'app-material-management',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTableComponent, StatusBadgeComponent],
  templateUrl: './material-management.html',
  styleUrl: './material-management.css',
})
export class MaterialManagement implements OnInit, OnDestroy {
  private readonly materialService = inject(MaterialService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly notificationService = inject(NotificationService);

  readonly categories = CATEGORIES;
  
  tableColumns: TableColumn[] = [
    { key: 'name', header: 'Material', width: '30%' },
    { key: 'category', header: 'Category', width: '16%' },
    { key: 'is_active', header: 'Status', width: '14%' },
    { key: 'updated_at', header: 'Updated', width: '18%' },
    { key: 'actions', header: 'Actions', width: '120px', align: 'center' },
  ];

  materials = signal<Material[]>([]);
  loadingState = signal<LoadingState>('idle');
  errorMessage = signal<string | null>(null);
  
  // Pagination state
  currentPage = signal(1);
  pageSize = signal(10);
  totalPages = signal(1);
  totalItems = signal(0);

  // Filters state
  searchQuery = signal('');
  selectedCategory = signal<string>('');
  statusFilter = signal<boolean | null>(null);

  // Modal state
  showModal = signal(false);
  modalMode = signal<'add' | 'edit'>('add');
  editingMaterial = signal<Material | null>(null);
  
  formData = signal<MaterialFormData>({
    name: '',
    category: null,
    description: null,
    recyclability: null,
    is_active: true,
  });
  
  formErrors = signal<Record<string, string>>({});
  submitting = signal(false);

  // Image upload state
  selectedImage = signal<File | null>(null);
  imagePreviewUrl = signal<string | null>(null);
  private readonly currentImageBroken = signal(false);

  /** The material's stored image, exposed by the API as `image_url`. */
  readonly currentImageUrl = computed(() => this.editingMaterial()?.image_url ?? null);

  /** Newly selected preview first, then the stored image, then a placeholder. */
  readonly displayImageUrl = computed(() =>
    this.imagePreviewUrl() ?? (this.currentImageBroken() ? null : this.currentImageUrl())
  );

  ngOnInit(): void {
    this.loadMaterials();
  }

  ngOnDestroy(): void {
    this.revokeImagePreview();
  }

  loadMaterials(): void {
    this.loadingState.set('loading');
    this.errorMessage.set(null);

    // Enforce max 50 per_page to respect Laravel validation rules
    const perPage = Math.min(this.pageSize(), 50);

    this.materialService.getMaterials({
      search: this.searchQuery() || undefined,
      category: this.selectedCategory() || undefined,
      is_active: this.statusFilter() !== null ? this.statusFilter()! : undefined,
      page: this.currentPage(),
      per_page: perPage,
    }).subscribe({
      next: (response) => {
        this.materials.set(response.data || []);
        if (response.meta) {
          this.currentPage.set(response.meta.current_page || 1);
          this.totalPages.set(response.meta.last_page || 1);
          this.totalItems.set(response.meta.total || 0);
          this.pageSize.set(response.meta.per_page || 10);
        }
        this.loadingState.set('success');
      },
      error: (error) => {
        console.error('Failed to load materials:', error);
        this.errorMessage.set(error?.error?.message || 'Failed to load materials. Please try again.');
        this.loadingState.set('error');
      },
    });
  }

  onSearchChange(query: string): void {
    this.searchQuery.set(query);
    this.currentPage.set(1); // Reset to first page on search
    this.loadMaterials();
  }

  onCategoryFilter(category: string): void {
    this.selectedCategory.set(this.selectedCategory() === category ? '' : category);
    this.currentPage.set(1); // Reset to first page on filter
    this.loadMaterials();
  }

  onStatusFilterChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    if (value === 'active') {
      this.statusFilter.set(true);
    } else if (value === 'inactive') {
      this.statusFilter.set(false);
    } else {
      this.statusFilter.set(null);
    }
    this.currentPage.set(1); // Reset to first page on filter
    this.loadMaterials();
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
    this.loadMaterials();
  }

  onPageSizeChange(size: number): void {
    // Ensure per_page never exceeds Laravel's maximum of 50
    const cappedSize = Math.min(size, 50);
    this.pageSize.set(cappedSize);
    this.currentPage.set(1); // Reset to first page on page size change
    this.loadMaterials();
  }

  openAddModal(): void {
    this.modalMode.set('add');
    this.editingMaterial.set(null);
    this.formData.set({
      name: '',
      category: null,
      description: null,
      recyclability: null,
      is_active: true,
    });
    this.resetImageState();
    this.formErrors.set({});
    this.showModal.set(true);
  }

  openEditModal(material: Material): void {
    this.modalMode.set('edit');
    this.editingMaterial.set(material);
    this.formData.set({
      name: material.name,
      category: material.category,
      description: material.description,
      recyclability: material.recyclability,
      is_active: material.is_active,
    });
    this.resetImageState();
    this.formErrors.set({});
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.editingMaterial.set(null);
    this.resetImageState();
    this.formErrors.set({});
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    // Reset so selecting the same file again still fires a change event.
    input.value = '';

    this.revokeImagePreview();

    if (!file) {
      this.selectedImage.set(null);
      return;
    }

    const errors = { ...this.formErrors() };
    delete errors['image'];

    const validationError = this.validateImageFile(file);
    if (validationError) {
      errors['image'] = validationError;
      this.formErrors.set(errors);
      this.selectedImage.set(null);
      return;
    }

    this.formErrors.set(errors);
    this.selectedImage.set(file);
    this.imagePreviewUrl.set(URL.createObjectURL(file));
  }

  /** Falls back to the placeholder when the stored image cannot be loaded. */
  onImageLoadError(): void {
    this.currentImageBroken.set(true);
  }

  validateForm(): boolean {
    const errors: Record<string, string> = {};
    const data = this.formData();

    if (!data.name || data.name.trim().length === 0) {
      errors['name'] = 'Material name is required';
    } else if (data.name.length > 255) {
      errors['name'] = 'Material name must not exceed 255 characters';
    }

    if (data.category && !CATEGORIES.includes(data.category as any)) {
      errors['category'] = 'Invalid category selected';
    }

    if (data.description && data.description.length > 5000) {
      errors['description'] = 'Description must not exceed 5000 characters';
    }

    if (data.recyclability && data.recyclability.length > 255) {
      errors['recyclability'] = 'Recyclability info must not exceed 255 characters';
    }

    const image = this.selectedImage();
    if (image) {
      const imageError = this.validateImageFile(image);
      if (imageError) {
        errors['image'] = imageError;
      }
    }

    this.formErrors.set(errors);
    return Object.keys(errors).length === 0;
  }

  submitForm(): void {
    if (!this.validateForm()) {
      return;
    }

    this.submitting.set(true);
    const data = this.formData();

    const request$ = this.modalMode() === 'add'
      ? this.materialService.create(data, this.selectedImage())
      : this.materialService.update(this.editingMaterial()!.id, this.buildUpdatePayload(data), this.selectedImage());

    request$.subscribe({
      next: () => {
        this.submitting.set(false);
        this.closeModal();
        this.loadMaterials();
      },
      error: (error) => {
        console.error('Failed to save material:', error);
        this.submitting.set(false);
        
        if (error?.error?.errors) {
          this.formErrors.set(error.error.errors);
        } else {
          this.formErrors.set({ 
            _general: error?.error?.message || 'Failed to save material. Please try again.' 
          });
        }
      },
    });
  }

  deleteMaterial(material: Material): void {
    if (!material.is_active) {
      return;
    }

    this.confirmationService
      .confirm({
        title: 'Deactivate Material',
        message: `Are you sure you want to deactivate "${material.name}"? This will set it to inactive.`,
        confirmText: 'Deactivate',
        cancelText: 'Cancel',
        type: 'warning',
      })
      .subscribe((confirmed) => {
        if (!confirmed) return;

        this.confirmationService.setLoading(true);
        this.materialService.delete(material.id).subscribe({
          next: () => {
            this.confirmationService.setLoading(false);
            this.notificationService.success(`Material "${material.name}" deactivated successfully`);
            this.loadMaterials();
          },
          error: (error) => {
            this.confirmationService.setLoading(false);
            console.error('Failed to delete material:', error);
            this.notificationService.error(error?.error?.message || 'Failed to deactivate material. Please try again.');
          },
        });
      });
  }

  formatDate(dateString: string | null): string {
    if (!dateString) return 'N/A';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  private buildUpdatePayload(data: MaterialFormData): Partial<MaterialFormData> {
    const original = this.editingMaterial();
    if (!original) {
      return data;
    }

    const payload: Partial<MaterialFormData> = {};

    if (data.name !== original.name) {
      payload.name = data.name;
    }
    if (data.category !== original.category) {
      payload.category = data.category;
    }
    if (data.description !== original.description) {
      payload.description = data.description;
    }
    if (data.recyclability !== original.recyclability) {
      payload.recyclability = data.recyclability;
    }
    if (data.is_active !== original.is_active) {
      payload.is_active = data.is_active;
    }

    return payload;
  }

  private validateImageFile(file: File): string | null {
    const extension = file.name.split('.').pop()?.toLowerCase() ?? '';
    const hasValidExtension = ACCEPTED_IMAGE_EXTENSIONS.includes(extension);
    const hasValidType = file.type === '' || ACCEPTED_IMAGE_TYPES.includes(file.type);

    if (!hasValidExtension || !hasValidType) {
      return 'Invalid image format. Only JPG, JPEG, PNG, and WEBP are allowed.';
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      return 'Image size must not exceed 5 MB.';
    }

    return null;
  }

  private resetImageState(): void {
    this.revokeImagePreview();
    this.selectedImage.set(null);
    this.currentImageBroken.set(false);
  }

  private revokeImagePreview(): void {
    const previewUrl = this.imagePreviewUrl();
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      this.imagePreviewUrl.set(null);
    }
  }
}
