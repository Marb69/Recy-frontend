import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfirmationService, ConfirmationState } from '../../services/confirmation.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="state.isOpen"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 backdrop-blur-sm p-4 transition-opacity duration-200"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 relative transform transition-all duration-200 scale-100"
        (click)="$event.stopPropagation()"
      >
        <!-- Icon -->
        <div class="flex justify-center mb-4" *ngIf="iconClasses">
          <div [ngClass]="iconClasses">
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path
                *ngIf="state.options?.type === 'danger'"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              />
              <path
                *ngIf="state.options?.type === 'warning'"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
              />
              <path
                *ngIf="state.options?.type === 'success'"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              />
              <path
                *ngIf="state.options?.type === 'info'"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              />
            </svg>
          </div>
        </div>

        <!-- Title -->
        <h2 class="text-lg font-semibold text-gray-900 text-center mb-2">
          {{ state.options?.title }}
        </h2>

        <!-- Message -->
        <p class="text-sm text-gray-600 text-center mb-6">
          {{ state.options?.message }}
        </p>

        <!-- Buttons -->
        <div class="flex gap-3">
          <button
            (click)="onCancel()"
            [disabled]="state.isLoading"
            class="flex-1 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ state.options?.cancelText || 'Cancel' }}
          </button>
          <button
            (click)="onConfirm()"
            [disabled]="state.isLoading"
            [ngClass]="confirmButtonClasses"
          >
            <span *ngIf="!state.isLoading">
              {{ state.options?.confirmText || 'Confirm' }}
            </span>
            <span *ngIf="state.isLoading" class="flex items-center justify-center">
              <svg class="w-4 h-4 animate-spin mr-2" fill="none" viewBox="0 0 24 24">
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Loading...
            </span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ConfirmationModalComponent implements OnInit, OnDestroy {
  private readonly confirmationService = inject(ConfirmationService);
  private readonly destroy$ = new Subject<void>();

  state: ConfirmationState = {
    isOpen: false,
    options: null,
    isLoading: false,
  };

  get iconClasses(): string {
    const baseClasses = 'flex items-center justify-center rounded-full w-12 h-12';
    const typeClasses = {
      danger: 'bg-red-100 text-red-600',
      warning: 'bg-yellow-100 text-yellow-600',
      success: 'bg-green-100 text-green-600',
      info: 'bg-blue-100 text-blue-600',
    };
    const type = this.state.options?.type || 'info';
    return `${baseClasses} ${typeClasses[type] || typeClasses.info}`;
  }

  get confirmButtonClasses(): string {
    const baseClasses =
      'flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
    const typeClasses = {
      danger: 'bg-red-600 text-white hover:bg-red-700',
      warning: 'bg-yellow-600 text-white hover:bg-yellow-700',
      success: 'bg-green-600 text-white hover:bg-green-700',
      info: 'bg-blue-600 text-white hover:bg-blue-700',
    };
    const type = this.state.options?.type || 'info';
    return `${baseClasses} ${typeClasses[type] || typeClasses.info}`;
  }

  ngOnInit(): void {
    this.confirmationService.state$.pipe(takeUntil(this.destroy$)).subscribe((state) => {
      this.state = state;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onConfirm(): void {
    if (!this.state.isLoading) {
      this.confirmationService.confirmAction();
    }
  }

  onCancel(): void {
    if (!this.state.isLoading) {
      this.confirmationService.cancel();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget && !this.state.isLoading) {
      this.confirmationService.cancel();
    }
  }
}
