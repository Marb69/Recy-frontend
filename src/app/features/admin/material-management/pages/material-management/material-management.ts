import { Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription, catchError } from 'rxjs';
import { MaterialService } from '../../services/material.service';
import { MaterialCategory } from '../../model/material-category.model';
import { GuidanceField, GUIDANCE_FIELDS, Material, MaterialFormData } from '../../model/material.model';
import { DataTableComponent, TableColumn, LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';
import { RealtimeBroadcastService } from '../../../../../core/realtime/realtime-broadcast.service';

const ACCEPTED_IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_GUIDANCE_ENTRIES = 10;
const MAX_GUIDANCE_ENTRY_LENGTH = 500;

/** Human-readable names used in guidance validation messages. */
const GUIDANCE_LABELS: Record<GuidanceField, string> = {
  reuse_suggestions: 'Reuse suggestion',
  disposal_guidance: 'Disposal step',
  safety_warnings: 'Safety warning',
};

@Component({
  selector: 'app-material-management',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTableComponent, StatusBadgeComponent, LoadingSpinnerComponent],
  templateUrl: './material-management.html',
  styleUrl: './material-management.css',
})
export class MaterialManagement implements OnInit, OnDestroy {
  private readonly materialService = inject(MaterialService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly notificationService = inject(NotificationService);
  private readonly realtime = inject(RealtimeBroadcastService);
  private realtimeSubscription?: Subscription;

  readonly categories = signal<MaterialCategory[]>([]);
  /** Mirrors the Laravel validation limit for the guidance lists. */
  readonly maxGuidanceEntries = MAX_GUIDANCE_ENTRIES;
  
  tableColumns: TableColumn[] = [
    { key: 'name', header: 'Material', width: '30%' },
    { key: 'category', header: 'Category', width: '16%' },
    { key: 'is_active', header: 'Status', width: '14%' },
    { key: 'updated_at', header: 'Updated', width: '18%' },
    { key: 'actions', header: 'Actions', width: '160px', align: 'center' },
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
    category_id: null,
    description: null,
    recyclability: null,
    reuse_suggestions: [],
    disposal_guidance: [],
    safety_warnings: [],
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

  // View (details) modal state
  showViewModal = signal(false);
  /** Fresh copy of the material fetched from the API for the details modal. */
  viewMaterial = signal<Material | null>(null);
  viewLoading = signal(false);
  viewError = signal<string | null>(null);
  /** The clicked row, kept as the fetch source so Retry can re-request it. */
  private readonly viewSource = signal<Material | null>(null);
  readonly viewImageBroken = signal(false);
  /** Row thumbnails that failed to load, keyed by their image URL. */
  private readonly brokenThumbnailUrls = signal<ReadonlySet<string>>(new Set());
  private viewRequest?: Subscription;
  private duplicateNameRequest?: Subscription;

  ngOnInit(): void {
    this.realtimeSubscription = this.realtime.adminChanges.subscribe((change) => {
      if (change.resource === 'materials') {
        this.loadMaterials();
      }
    });
    this.loadCategories();
    this.loadMaterials();
  }

  loadCategories(): void {
    this.materialService.getCategories(true).subscribe({
      next: (response) => this.categories.set(response.data ?? []),
      error: () => this.notificationService.error('Could not load material categories.'),
    });
  }

  ngOnDestroy(): void {
    this.realtimeSubscription?.unsubscribe();
    this.revokeImagePreview();
    this.cancelViewRequest();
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
      category_id: null,
      description: null,
      recyclability: null,
      reuse_suggestions: [],
      disposal_guidance: [],
      safety_warnings: [],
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
      category_id: material.category_id,
      description: material.description,
      recyclability: material.recyclability,
      // Copies keep edits inside the modal from mutating the table row.
      reuse_suggestions: [...(material.reuse_suggestions ?? [])],
      disposal_guidance: [...(material.disposal_guidance ?? [])],
      safety_warnings: [...(material.safety_warnings ?? [])],
      is_active: material.is_active,
    });
    this.resetImageState();
    this.formErrors.set({});
    this.showModal.set(true);
  }

  closeModal(): void {
    if (this.duplicateNameRequest) {
      this.duplicateNameRequest.unsubscribe();
      this.duplicateNameRequest = undefined;
      this.submitting.set(false);
    }
    this.showModal.set(false);
    this.editingMaterial.set(null);
    this.resetImageState();
    this.formErrors.set({});
  }

  /** Opens the details modal and fetches the material fresh from the API. */
  openViewModal(material: Material): void {
    this.viewSource.set(material);
    this.showViewModal.set(true);
    this.fetchViewMaterial(material);
  }

  retryViewMaterial(): void {
    const source = this.viewSource();
    if (source) {
      this.fetchViewMaterial(source);
    }
  }

  closeViewModal(): void {
    this.showViewModal.set(false);
    this.cancelViewRequest();
    this.viewSource.set(null);
    this.viewMaterial.set(null);
    this.viewError.set(null);
    this.viewImageBroken.set(false);
  }

  /** Whether a stored row thumbnail already failed to load. */
  isThumbnailBroken(imageUrl: string | null | undefined): boolean {
    return !!imageUrl && this.brokenThumbnailUrls().has(imageUrl);
  }

  /** Swaps a failed row thumbnail for the placeholder. */
  onThumbnailLoadError(imageUrl: string | null | undefined): void {
    if (!imageUrl) {
      return;
    }
    this.brokenThumbnailUrls.update((urls) => new Set(urls).add(imageUrl));
  }

  /** Falls back to the placeholder when the material image cannot be loaded. */
  onViewImageLoadError(): void {
    this.viewImageBroken.set(true);
  }

  @HostListener('document:keydown.escape')
  onEscapePressed(): void {
    if (this.showViewModal()) {
      this.closeViewModal();
    }
  }

  private fetchViewMaterial(material: Material): void {
    this.cancelViewRequest();
    this.viewLoading.set(true);
    this.viewError.set(null);
    this.viewMaterial.set(null);
    this.viewImageBroken.set(false);

    // The public slug endpoint covers active materials; the admin list
    // lookup is the fallback for inactive ones it cannot return.
    this.viewRequest = this.materialService
      .getBySlug(material.slug)
      .pipe(catchError(() => this.materialService.findById(material.id, material.name)))
      .subscribe({
        next: (data) => {
          this.viewMaterial.set(data);
          this.viewLoading.set(false);
        },
        error: (error) => {
          console.error('Failed to load material details:', error);
          this.viewError.set(this.resolveViewErrorMessage(error));
          this.viewLoading.set(false);
        },
      });
  }

  private cancelViewRequest(): void {
    this.viewRequest?.unsubscribe();
    this.viewRequest = undefined;
  }

  private resolveViewErrorMessage(error: any): string {
    // Errors thrown while locating/mapping the material carry a friendly
    // message and have no HTTP payload; API and network errors do.
    if (error?.error === undefined && typeof error?.message === 'string') {
      return error.message;
    }
    return error?.error?.message || 'Failed to load material details. Please try again.';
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
    } else if (data.name.trim().length > 255) {
      errors['name'] = 'Material name must not exceed 255 characters';
    }

    if (data.category_id === null || !this.categories().some((category) => category.id === data.category_id)) {
      const currentInactiveCategory = this.editingMaterial()?.category_id === data.category_id;
      if (!currentInactiveCategory) errors['category_id'] = 'Choose an active category';
    }

    if (data.description && data.description.length > 5000) {
      errors['description'] = 'Description must not exceed 5000 characters';
    }

    if (data.recyclability && data.recyclability.length > 255) {
      errors['recyclability'] = 'Recyclability info must not exceed 255 characters';
    }

    this.validateGuidance(data, errors);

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

  clearMaterialNameError(): void {
    const errors = { ...this.formErrors() };
    delete errors['name'];
    this.formErrors.set(errors);
  }

  /** Adds an empty row to one of the repeatable guidance lists. */
  addGuidanceEntry(field: GuidanceField): void {
    const entries = this.formData()[field];

    if (entries.length >= MAX_GUIDANCE_ENTRIES) {
      return;
    }

    this.formData.update((data) => ({ ...data, [field]: [...data[field], ''] }));
    this.clearGuidanceError(field);
  }

  /** Writes a single guidance entry without replacing the whole list. */
  updateGuidanceEntry(field: GuidanceField, index: number, event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    this.formData.update((data) => ({
      ...data,
      [field]: data[field].map((entry, i) => (i === index ? value : entry)),
    }));
    this.clearGuidanceError(field);
  }

  /** Removes a single entry while keeping the order of the remaining ones. */
  removeGuidanceEntry(field: GuidanceField, index: number): void {
    const entries = [...this.formData()[field]];
    entries.splice(index, 1);
    this.formData.update((data) => ({ ...data, [field]: entries }));
    this.clearGuidanceError(field);
  }

  /** Server-side errors for a guidance list, including the first entry. */
  guidanceError(field: GuidanceField): string | null {
    const errors = this.formErrors();
    return errors[field] ?? errors[`${field}.0`] ?? null;
  }

  private validateGuidance(data: MaterialFormData, errors: Record<string, string>): void {
    for (const field of GUIDANCE_FIELDS) {
      const entries = data[field] ?? [];
      const label = GUIDANCE_LABELS[field];

      if (entries.length > MAX_GUIDANCE_ENTRIES) {
        errors[field] = `${label} list must not exceed ${MAX_GUIDANCE_ENTRIES} entries.`;
        continue;
      }

      for (const entry of entries) {
        if (!entry || entry.trim().length === 0) {
          errors[field] = `Each ${label.toLowerCase()} cannot be empty.`;
          break;
        }

        if (entry.length > MAX_GUIDANCE_ENTRY_LENGTH) {
          errors[field] = `${label} entries must not exceed ${MAX_GUIDANCE_ENTRY_LENGTH} characters.`;
          break;
        }
      }
    }
  }

  private clearGuidanceError(field: GuidanceField): void {
    const errors = { ...this.formErrors() };
    delete errors[field];
    delete errors[`${field}.0`];
    this.formErrors.set(errors);
  }

  submitForm(): void {
    if (this.submitting()) return;
    if (!this.validateForm()) {
      return;
    }

    const data = this.normalizedFormData();
    const original = this.editingMaterial();
    data.name = data.name.trim();

    if (this.modalMode() === 'add') {
      this.confirmationService.confirm({
        title: 'Confirm Add Material?',
        message: 'Are you sure you want to add this material to the catalog?',
        confirmText: 'Confirm Add',
        cancelText: 'Cancel',
        type: 'success',
      }).subscribe((confirmed) => {
        if (confirmed && this.showModal()) this.checkAddNameAndSave(data);
      });
      return;
    }

    const unchangedName = original !== null
      && original.name.trim().toLowerCase() === data.name.toLowerCase();

    if (!unchangedName) {
      this.submitting.set(true);
      this.materialService.hasDuplicateName(data.name, original?.id).subscribe({
        next: (duplicate) => {
          this.submitting.set(false);
          if (duplicate) {
            this.formErrors.update((errors) => ({
              ...errors,
              name: 'This material already exists. Please use a different material name.',
            }));
            return;
          }
          this.confirmAndSave(data, original);
        },
        error: () => {
          this.submitting.set(false);
          this.formErrors.update((errors) => ({
            ...errors,
            _general: 'Could not verify the material name. Please try again.',
          }));
        },
      });
      return;
    }

    this.confirmAndSave(data, original);
  }

  private checkAddNameAndSave(data: MaterialFormData): void {
    if (!this.showModal() || this.submitting()) return;
    this.submitting.set(true);
    this.duplicateNameRequest = this.materialService.hasDuplicateName(data.name).subscribe({
      next: (duplicate) => {
        this.duplicateNameRequest = undefined;
        this.submitting.set(false);
        if (!this.showModal()) return;
        if (duplicate) {
          this.formErrors.update((errors) => ({
            ...errors,
            name: 'This material already exists. Please use a different material name.',
          }));
          return;
        }
        this.saveMaterial(data);
      },
      error: () => {
        this.duplicateNameRequest = undefined;
        this.submitting.set(false);
        if (this.showModal()) {
          this.formErrors.update((errors) => ({
            ...errors,
            _general: 'Could not verify the material name. Please try again.',
          }));
        }
      },
    });
  }

  private confirmAndSave(data: MaterialFormData, original: Material | null): void {
    const statusChanged = this.modalMode() === 'edit' && original !== null && data.is_active !== original.is_active;

    if (statusChanged && original) {
      const activating = data.is_active;
      this.confirmationService.confirm({
        title: activating ? 'Activate Material?' : 'Deactivate Material?',
        message: activating
          ? `Are you sure you want to activate "${original.name}"? It will become available in the public Material Guide.`
          : `Are you sure you want to deactivate "${original.name}"? It will become inactive and will no longer be available in the public Material Guide.`,
        confirmText: activating ? 'Activate' : 'Deactivate',
        cancelText: 'Cancel',
        type: activating ? 'info' : 'warning',
      }).subscribe((confirmed) => {
        if (confirmed) this.saveMaterial(data);
      });
      return;
    }

    this.saveMaterial(data);
  }

  private saveMaterial(data: MaterialFormData): void {
    if (this.submitting()) return;
    this.submitting.set(true);

    const request$ = this.modalMode() === 'add'
      ? this.materialService.create(data, this.selectedImage())
      : this.materialService.update(this.editingMaterial()!.id, this.buildUpdatePayload(data), this.selectedImage());

    request$.subscribe({
      next: () => {
        this.submitting.set(false);
        const original = this.editingMaterial();
        if (original && data.is_active !== original.is_active) {
          this.notificationService.success(`Material "${original.name}" ${data.is_active ? 'activated' : 'deactivated'} successfully`);
        } else if (!original && this.modalMode() === 'add') {
          this.notificationService.success(`Material "${data.name}" created successfully`);
        }
        this.closeModal();
        this.loadMaterials();
      },
      error: (error) => {
        console.error('Failed to save material:', error);
        this.submitting.set(false);
        
        if (error?.error?.errors) {
          const errors = Object.fromEntries(
            Object.entries(error.error.errors as Record<string, unknown>).map(([field, messages]) => [
              field,
              Array.isArray(messages) ? String(messages[0] ?? '') : String(messages ?? ''),
            ]),
          );
          this.formErrors.set(errors);
        } else {
          this.formErrors.set({ 
            _general: error?.error?.message || 'Failed to save material. Please try again.' 
          });
        }
      },
    });
  }

  deactivateMaterial(material: Material): void {
    if (!material.is_active) return;
    this.confirmationService
      .confirm({
        title: 'Deactivate Material?',
        message: `Are you sure you want to deactivate "${material.name}"? It will become inactive and will no longer be available in the public Material Guide.`,
        confirmText: 'Deactivate',
        cancelText: 'Cancel',
        type: 'warning',
      })
      .subscribe((confirmed) => {
        if (!confirmed) return;

        this.confirmationService.setLoading(true);
        this.materialService.update(material.id, { is_active: false }).subscribe({
          next: () => {
            this.confirmationService.setLoading(false);
            this.materials.update((items) => items.map((item) => item.id === material.id ? { ...item, is_active: false } : item));
            this.notificationService.success(`Material "${material.name}" deactivated successfully`);
          },
          error: (error) => {
            this.confirmationService.setLoading(false);
            console.error('Failed to deactivate material:', error);
            this.notificationService.error(error?.error?.message || 'Failed to delete material. Please try again.');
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
    if (data.category_id !== original.category_id) {
      payload.category_id = data.category_id;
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

    for (const field of GUIDANCE_FIELDS) {
      // Guidance fields are only submitted when they actually changed, so
      // editing unrelated material details keeps the stored lists intact.
      if (!this.sameGuidanceList(data[field], original[field])) {
        payload[field] = this.trimGuidanceEntries(data[field] ?? []);
      }
    }

    return payload;
  }

  /** Returns the form with every guidance entry trimmed. */
  private normalizedFormData(): MaterialFormData {
    const data = this.formData();

    return {
      ...data,
      reuse_suggestions: this.trimGuidanceEntries(data.reuse_suggestions),
      disposal_guidance: this.trimGuidanceEntries(data.disposal_guidance),
      safety_warnings: this.trimGuidanceEntries(data.safety_warnings),
    };
  }

  private trimGuidanceEntries(entries: string[]): string[] {
    return (entries ?? []).map((entry) => entry.trim());
  }

  private sameGuidanceList(left: string[] | null | undefined, right: string[] | null | undefined): boolean {
    const current = left ?? [];
    const stored = right ?? [];

    return current.length === stored.length
      && current.every((entry, index) => entry === stored[index]);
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
