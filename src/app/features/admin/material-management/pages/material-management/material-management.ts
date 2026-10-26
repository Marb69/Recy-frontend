import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialService } from '../../services/material.service';
import { Material, MaterialFormData } from '../../model/material.model';
import { DataTableComponent, TableColumn, LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';

const CATEGORIES = ['Plastic', 'Metal', 'Paper', 'Glass', 'E-Waste', 'Fabric'] as const;

@Component({
  selector: 'app-material-management',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTableComponent, StatusBadgeComponent],
  templateUrl: './material-management.html',
  styleUrl: './material-management.css',
})
export class MaterialManagement implements OnInit {
  private readonly materialService = inject(MaterialService);

  readonly categories = CATEGORIES;
  
  tableColumns: TableColumn[] = [
    { key: 'name', header: 'MATERIAL' },
    { key: 'category', header: 'CATEGORY' },
    { key: 'is_active', header: 'STATUS' },
    { key: 'updated_at', header: 'UPDATED' },
    { key: 'actions', header: 'ACTIONS' },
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

  ngOnInit(): void {
    this.loadMaterials();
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
    this.formErrors.set({});
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.editingMaterial.set(null);
    this.formErrors.set({});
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
      ? this.materialService.create(data)
      : this.materialService.update(this.editingMaterial()!.id, data);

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
    if (!confirm(`Are you sure you want to deactivate "${material.name}"? This will set it to inactive.`)) {
      return;
    }

    this.materialService.delete(material.id).subscribe({
      next: () => {
        this.loadMaterials();
      },
      error: (error) => {
        console.error('Failed to delete material:', error);
        alert(error?.error?.message || 'Failed to deactivate material. Please try again.');
      },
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
}
