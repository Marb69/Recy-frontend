import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccessControlService } from '../../services/access-control.service';
import { AdminUser, AdminUserFormData, AdminUserSummary } from '../../models/admin-user.model';
import { DataTableComponent, LoadingState } from '../../../../../shared/components/data-table/data-table.component';
import { ConfirmationService } from '../../../../../shared/services/confirmation.service';
import { NotificationService } from '../../../../../shared/services/notification.service';

@Component({
  selector: 'app-access-control',
  standalone: true,
  imports: [CommonModule, FormsModule, DataTableComponent],
  templateUrl: './access-control.html',
  styleUrl: './access-control.css',
})
export class AccessControl implements OnInit {
  private readonly accessControlService = inject(AccessControlService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly notificationService = inject(NotificationService);

  users = signal<AdminUser[]>([]);
  loadingState = signal<LoadingState>('loading');
  errorMessage = signal<string | null>(null);

  currentPage = signal(1);
  pageSize = signal(10);
  totalItems = signal(0);
  totalPages = computed(() => Math.ceil(this.totalItems() / this.pageSize()));

  searchQuery = signal('');
  roleFilter = signal<string | undefined>(undefined);

  summary = signal<AdminUserSummary>({
    total: 0,
    administrators: 0,
    users: 0,
  });

  showModal = signal(false);
  modalMode = signal<'add' | 'edit'>('add');
  currentUserId = signal<number | null>(null);

  formData = signal<AdminUserFormData>({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'user',
  });

  submitting = signal(false);
  formErrors = signal<Record<string, string>>({});

  tableColumns = [
    { header: 'User & Email', key: 'user', width: '30%' },
    { header: 'Role', key: 'role', width: '14%' },
    { header: 'Status', key: 'status', width: '16%' },
    { header: 'Created', key: 'created_at', width: '18%' },
    { header: 'Actions', key: 'actions', width: '120px', align: 'center' as const },
  ];

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loadingState.set('loading');
    this.accessControlService.getUsers({
      page: this.currentPage(),
      per_page: this.pageSize(),
      search: this.searchQuery() || undefined,
      role: this.roleFilter(),
    }).subscribe({
      next: (res) => {
        this.users.set(res.data);
        this.totalItems.set(res.meta?.total || res.data.length);
        if (res.summary) {
          this.summary.set(res.summary);
        }
        this.loadingState.set('success');
        this.errorMessage.set(null);
      },
      error: (err) => {
        this.loadingState.set('error');
        this.errorMessage.set(err.error?.message || 'Failed to load users.');
      }
    });
  }

  onSearchInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    this.currentPage.set(1);
    this.loadUsers();
  }

  onRoleFilterChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.roleFilter.set(value || undefined);
    this.currentPage.set(1);
    this.loadUsers();
  }

  onPageChange(page: number) {
    this.currentPage.set(page);
    this.loadUsers();
  }

  onPageSizeChange(size: number) {
    this.pageSize.set(size);
    this.currentPage.set(1);
    this.loadUsers();
  }

  openAddModal() {
    this.modalMode.set('add');
    this.currentUserId.set(null);
    this.formData.set({
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      role: 'admin',
    });
    this.formErrors.set({});
    this.showModal.set(true);
  }

  openEditModal(user: AdminUser) {
    this.modalMode.set('edit');
    this.currentUserId.set(user.id);
    this.formData.set({
      name: user.name,
      email: user.email,
      role: user.role,
    });
    this.formErrors.set({});
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.formErrors.set({});
  }

  submitForm() {
    this.submitting.set(true);
    this.formErrors.set({});

    const isAdd = this.modalMode() === 'add';
    const id = this.currentUserId();
    
    // Create copy for submission, omit empty passwords in edit mode
    const payload: any = { ...this.formData() };
    if (!isAdd && !payload.password) {
      delete payload.password;
      delete payload.password_confirmation;
    }

    const obs = isAdd
      ? this.accessControlService.create(payload)
      : this.accessControlService.update(id || 0, payload);

    obs.subscribe({
      next: () => {
        this.submitting.set(false);
        this.closeModal();
        this.loadUsers();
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

  deleteUser(user: AdminUser) {
    this.confirmationService
      .confirm({
        title: 'Delete User',
        message: `Are you sure you want to delete user ${user.name}? This action cannot be undone.`,
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger',
      })
      .subscribe((confirmed) => {
        if (!confirmed) return;

        this.confirmationService.setLoading(true);
        this.accessControlService.delete(user.id).subscribe({
          next: () => {
            this.confirmationService.setLoading(false);
            this.notificationService.success(`User "${user.name}" deleted successfully`);
            this.loadUsers();
          },
          error: (err) => {
            this.confirmationService.setLoading(false);
            this.notificationService.error(err.error?.message || 'Failed to delete user.');
          },
        });
      });
  }

  formatDate(date: string) {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  }
}
