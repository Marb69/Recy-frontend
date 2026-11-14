import { Injectable, inject } from '@angular/core';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

import { AuthService } from '../auth/auth.service';
import { environment } from '../../../environments/environment';
import { NotificationService } from '../../shared/services/notification.service';

interface ScanNotificationPayload {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

@Injectable({ providedIn: 'root' })
export class RealtimeBroadcastService {
  private readonly auth = inject(AuthService);
  private readonly notifications = inject(NotificationService);
  private echo: Echo<'reverb'> | null = null;
  private connectedUserId: number | null = null;

  connectToUser(userId: number): void {
    if (typeof window === 'undefined' || !environment.reverb.key || !this.auth.getToken()) {
      return;
    }

    if (this.connectedUserId === userId && this.echo) {
      return;
    }

    this.disconnect();

    this.echo = new Echo({
      broadcaster: 'reverb',
      key: environment.reverb.key,
      wsHost: environment.reverb.host,
      wsPort: environment.reverb.port,
      wssPort: environment.reverb.port,
      forceTLS: environment.reverb.scheme === 'https',
      enabledTransports: ['ws', 'wss'],
      Pusher,
      channelAuthorization: {
        endpoint: environment.reverb.authEndpoint,
        transport: 'ajax',
        headersProvider: () => ({
          Authorization: `Bearer ${this.auth.getToken() ?? ''}`,
          Accept: 'application/json',
        }),
      },
    });

    this.connectedUserId = userId;
    this.echo.private(`users.${userId}`).listen('.scan.notification', (payload: ScanNotificationPayload) => {
      if (payload?.message && ['success', 'error', 'info', 'warning'].includes(payload.type)) {
        this.notifications.show(payload.message, payload.type);
      }
    });
  }

  disconnect(): void {
    this.echo?.disconnect();
    this.echo = null;
    this.connectedUserId = null;
  }
}
