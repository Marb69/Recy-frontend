import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataTableComponent, LoadingState, TableColumn } from '../../../../../shared/components/data-table/data-table.component';
import { StatusBadgeComponent } from '../../../../../shared/components/status-badge/status-badge.component';
import { MaterialService } from '../../services/material.service';
import { MaterialCategory, MaterialCategoryFormData } from '../../model/material-category.model';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';

@Component({
  selector: 'app-category-management',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTableComponent, StatusBadgeComponent],
  templateUrl: './category-management.html',
})
export class CategoryManagement implements OnInit {
  private readonly service = inject(MaterialService);
  private readonly confirmation = inject(ConfirmationService);
  private readonly notifications = inject(NotificationService);
  readonly categories = signal<MaterialCategory[]>([]);
  readonly search = signal('');
  readonly status = signal('all');
  readonly loadingState = signal<LoadingState>('loading');
  readonly error = signal('');
  readonly currentPage = signal(1);
  readonly pageSize = signal(10);
  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize())));
  readonly pageCategories = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize();
    return this.filtered().slice(start, start + this.pageSize());
  });
  readonly tableColumns: TableColumn[] = [
    { key: 'name', header: 'Category', width: '24%' },
    { key: 'description', header: 'Description', width: '30%' },
    { key: 'ml_class', header: 'MobileNetV4', width: '18%' },
    { key: 'is_active', header: 'Status', width: '14%' },
    { key: 'actions', header: 'Actions', width: '160px', align: 'center' },
  ];
  readonly modal = signal(false);
  readonly saving = signal(false);
  readonly formErrors = signal<Record<string, string[]>>({});
  readonly editing = signal<MaterialCategory | null>(null);
  form: MaterialCategoryFormData = { name: '', description: '', ml_class: null, is_active: true };
  readonly mlClasses = ['cardboard', 'glass', 'metal', 'paper', 'plastic', 'trash'];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loadingState.set('loading');
    this.error.set('');
    this.service.getCategories().subscribe({
      next: (response) => {
        this.categories.set([...(response.data ?? [])].sort((a, b) =>
          (b.created_at ?? '').localeCompare(a.created_at ?? '') || b.id - a.id));
        this.currentPage.set(Math.min(this.currentPage(), this.totalPages()));
        this.loadingState.set('success');
      },
      error: () => {
        this.error.set('Could not load categories. Please try again.');
        this.loadingState.set('error');
      },
    });
  }

  filtered(): MaterialCategory[] {
    const query = this.search().trim().toLowerCase();
    return this.categories().filter((category) =>
      (!query || category.name.toLowerCase().includes(query) ||
        (category.description ?? '').toLowerCase().includes(query) ||
        (category.ml_class ?? '').toLowerCase().includes(query)) &&
      (this.status() === 'all' || String(category.is_active) === this.status()));
  }

  onSearchChange(value: string): void {
    this.search.set(value);
    this.currentPage.set(1);
  }

  onStatusChange(value: string): void {
    this.status.set(value);
    this.currentPage.set(1);
  }

  onPageChange(page: number): void { this.currentPage.set(page); }

  onPageSizeChange(size: number): void {
    this.pageSize.set(size);
    this.currentPage.set(1);
  }

  openAdd(): void {
    this.editing.set(null);
    this.form = { name: '', description: '', ml_class: null, is_active: true };
    this.formErrors.set({});
    this.modal.set(true);
  }

  openEdit(category: MaterialCategory): void {
    this.editing.set(category);
    this.form = { name: category.name, description: category.description, ml_class: category.ml_class, is_active: category.is_active };
    this.formErrors.set({});
    this.modal.set(true);
  }

  save(): void {
    this.saving.set(true);
    this.error.set('');
    const request = this.editing()
      ? this.service.updateCategory(this.editing()!.id, this.form)
      : this.service.createCategory(this.form);
    request.subscribe({
      next: () => {
        const edited = this.editing();
        const statusChanged = edited !== null && edited.is_active !== this.form.is_active;
        const activated = this.form.is_active;
        const savedName = this.form.name;
        this.saving.set(false);
        this.modal.set(false);
        this.load();
        if (statusChanged) {
          this.notifications.success(`Category "${savedName}" ${activated ? 'activated' : 'deactivated'} successfully`);
        }
      },
      error: (error) => {
        this.formErrors.set(error?.error?.errors ?? {});
        this.error.set(error?.error?.message ?? 'Could not save category. Please check the form.');
        this.saving.set(false);
      },
    });
  }

  deleteCategory(category: MaterialCategory): void {
    if (!category.is_active) return;
    this.confirmation.confirm({
      title: 'Deactivate Category',
      message: `Are you sure you want to deactivate "${category.name}"? It will be hidden from the public materials catalog.`,
      confirmText: 'Deactivate',
      cancelText: 'Cancel',
      type: 'warning',
    }).subscribe((confirmed) => {
      if (!confirmed) return;
      this.confirmation.setLoading(true);
      this.service.deactivateCategory(category.id).subscribe({
        next: () => {
          this.confirmation.setLoading(false);
          this.notifications.success(`Category "${category.name}" deactivated successfully`);
          this.categories.update((items) => items.map((item) => item.id === category.id ? { ...item, is_active: false } : item));
        },
        error: (err) => {
          this.confirmation.setLoading(false);
          this.notifications.error(err?.error?.message || 'Could not deactivate category. Please try again.');
        },
      });
    });
  }

  fieldError(field: string): string { return this.formErrors()[field]?.[0] ?? ''; }
}
