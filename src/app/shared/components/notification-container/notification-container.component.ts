import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../../services/notification.service';

@Component({
  selector: 'app-notification-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-4 right-4 z-50 space-y-3 max-w-sm w-full pointer-events-none">
      @for (notification of notificationService.notifications(); track notification.id) {
        <div
          [ngClass]="getNotificationClasses(notification.type)"
          class="notification-toast pointer-events-auto shadow-lg rounded-lg overflow-hidden transition-all duration-300"
        >
          <div class="p-4 flex items-start gap-3">
            <!-- Icon -->
            <div [ngClass]="getIconClasses(notification.type)" class="flex-shrink-0 rounded-full p-1">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                @if (notification.type === 'success') {
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                }
                @if (notification.type === 'error') {
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
                }
                @if (notification.type === 'warning') {
                  <path d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" />
                }
                @if (notification.type === 'info') {
                  <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
                }
              </svg>
            </div>

            <!-- Message -->
            <p class="text-sm font-medium flex-1" [ngClass]="getTextClasses(notification.type)">
              {{ notification.message }}
            </p>

            <!-- Close Button -->
            <button
              (click)="close(notification.id)"
              class="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Dismiss notification"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
              </svg>
            </button>
          </div>

          <!-- Progress bar -->
          @if (notification.duration > 0) {
            <div
              class="notification-progress"
              [style.animation-duration.ms]="notification.duration"
            ></div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .notification-toast {
      animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes slideIn {
      from {
        transform: translateY(-20px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    @keyframes progressShrink {
      from {
        width: 100%;
      }
      to {
        width: 0%;
      }
    }

    .notification-progress {
      height: 3px;
      background: currentColor;
      opacity: 0.4;
      animation: progressShrink linear forwards;
    }
  `],
})
export class NotificationContainerComponent {
  readonly notificationService = inject(NotificationService);

  close(id: string): void {
    this.notificationService.remove(id);
  }

  getNotificationClasses(type: string): string {
    const classes = {
      success: 'bg-green-50 border border-green-200',
      error: 'bg-red-50 border border-red-200',
      warning: 'bg-yellow-50 border border-yellow-200',
      info: 'bg-blue-50 border border-blue-200',
    };
    return classes[type as keyof typeof classes] || classes.info;
  }

  getIconClasses(type: string): string {
    const classes = {
      success: 'text-green-600',
      error: 'text-red-600',
      warning: 'text-yellow-600',
      info: 'text-blue-600',
    };
    return classes[type as keyof typeof classes] || classes.info;
  }

  getTextClasses(type: string): string {
    const classes = {
      success: 'text-green-800',
      error: 'text-red-800',
      warning: 'text-yellow-800',
      info: 'text-blue-800',
    };
    return classes[type as keyof typeof classes] || classes.info;
  }
}
