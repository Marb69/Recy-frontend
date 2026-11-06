import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration: number;
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly notificationsSignal = signal<Notification[]>([]);
  readonly notifications = this.notificationsSignal.asReadonly();

  private idCounter = 0;

  show(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info', duration?: number): void {
    const id = `notification-${++this.idCounter}`;
    
    const defaultDurations = {
      success: 3000,
      error: 5000,
      warning: 4000,
      info: 3000,
    };
    const finalDuration = duration ?? defaultDurations[type];

    const notification: Notification = { id, message, type, duration: finalDuration };

    this.notificationsSignal.update((current) => {
      // Prevent duplicate active notifications with same message and type
      if (current.some((n) => n.message === message && n.type === type)) {
        return current;
      }
      return [...current, notification];
    });

    if (finalDuration > 0) {
      setTimeout(() => {
        this.remove(id);
      }, finalDuration);
    }
  }

  success(message: string, duration?: number): void {
    this.show(message, 'success', duration);
  }

  error(message: string, duration?: number): void {
    this.show(message, 'error', duration);
  }

  info(message: string, duration?: number): void {
    this.show(message, 'info', duration);
  }

  warning(message: string, duration?: number): void {
    this.show(message, 'warning', duration);
  }

  remove(id: string): void {
    this.notificationsSignal.update((current) => current.filter((n) => n.id !== id));
  }
}
