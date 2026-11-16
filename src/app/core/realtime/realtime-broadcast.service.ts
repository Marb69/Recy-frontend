import { Injectable, inject } from '@angular/core';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import { Subject, Subscription, interval } from 'rxjs';

import { AuthService } from '../auth/auth.service';
import { environment } from '../../../environments/environment';
import { NotificationService } from '../../shared/services/notification.service';

interface ScanNotificationPayload {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface AdminDataChange {
  resource: 'materials' | 'prices' | 'junkshops';
  action: 'created' | 'updated' | 'deactivated';
  id: number;
}

export interface PublicCatalogChange extends AdminDataChange {}

@Injectable({ providedIn: 'root' })
export class RealtimeBroadcastService {
  private readonly auth = inject(AuthService);
  private readonly notifications = inject(NotificationService);
  private echo: Echo<'reverb'> | null = null;
  private connectedUserId: number | null = null;
  private connectedAdmin = false;
  private adminChannelAuthorized = false;
  private publicCatalogSubscribed = false;
  private fallbackSubscription?: Subscription;
  readonly adminChanges = new Subject<AdminDataChange>();
  readonly publicCatalogChanges = new Subject<PublicCatalogChange>();
  isConnected = false;
  private publicCatalogConnected = false;

  get isAdminChannelReady(): boolean {
    return this.isConnected && this.adminChannelAuthorized;
  }

  private get isPublicCatalogReady(): boolean {
    return this.isConnected && this.publicCatalogSubscribed;
  }

  get socketId(): string | null {
    return this.echo?.connector.pusher.connection.socket_id ?? null;
  }

  connectToUser(userId: number): void {
    if (typeof window === 'undefined' || !environment.reverb.key || !this.auth.isAuthenticated()) {
      return;
    }

    if (this.connectedUserId === userId && this.echo) {
      return;
    }

    this.disconnect();

    this.createEcho();
    this.connectedUserId = userId;
    this.echo!.private(`users.${userId}`).listen('.scan.notification', (payload: ScanNotificationPayload) => {
      if (payload?.message && ['success', 'error', 'info', 'warning'].includes(payload.type)) {
        this.notifications.show(payload.message, payload.type);
      }
    }).error((error: unknown) => this.handleChannelAuthorizationError(error));
    this.connectToPublicCatalog();
    this.startFallback();
  }

  private connectToPublicCatalog(): void {
    if (!this.echo || this.publicCatalogConnected) {
      return;
    }

    this.publicCatalogConnected = true;
    const channel = this.echo.channel('public.catalog');
    channel.subscribed(() => {
      this.publicCatalogSubscribed = true;
    }).error((error: unknown) => {
      this.publicCatalogSubscribed = false;
      console.error('Public catalog realtime subscription failed:', error);
    });
    channel.listen('.catalog.data.changed', (payload: PublicCatalogChange) => {
      if (payload && ['materials', 'prices', 'junkshops'].includes(payload.resource)) {
        this.publicCatalogChanges.next(payload);
      }
    });
  }

  connectToAdmin(): void {
    if (typeof window === 'undefined' || !environment.reverb.key || !this.auth.isAuthenticated()) {
      return;
    }

    if (this.connectedAdmin && this.echo) {
      return;
    }

    this.createEcho();
    this.connectToPublicCatalog();
    this.connectedAdmin = true;
    this.startFallback();
    const channel = this.echo!.private('admins');
    channel.subscribed(() => {
      this.adminChannelAuthorized = true;
    }).error((error: unknown) => {
      this.adminChannelAuthorized = false;
      this.handleChannelAuthorizationError(error);
      console.error('Admin realtime channel authorization failed:', error);
    });
    channel.listen('.admin.data.changed', (payload: AdminDataChange) => {
      if (payload && ['materials', 'prices', 'junkshops'].includes(payload.resource)) {
        this.adminChanges.next(payload);
      }
    });
  }

  private startFallback(): void {
    if (this.fallbackSubscription) {
      return;
    }

    this.fallbackSubscription = interval(30_000).subscribe(() => {
      if (!this.isPublicCatalogReady) {
        this.publicCatalogChanges.next({ resource: 'materials', action: 'updated', id: 0 });
        this.publicCatalogChanges.next({ resource: 'prices', action: 'updated', id: 0 });
        this.publicCatalogChanges.next({ resource: 'junkshops', action: 'updated', id: 0 });
      }
      if (this.connectedAdmin && !this.isAdminChannelReady) {
        this.adminChanges.next({ resource: 'materials', action: 'updated', id: 0 });
        this.adminChanges.next({ resource: 'prices', action: 'updated', id: 0 });
        this.adminChanges.next({ resource: 'junkshops', action: 'updated', id: 0 });
      }
    });
  }

  private handleChannelAuthorizationError(error: unknown): void {
    const response = typeof error === 'object' && error !== null && 'error' in error
      ? (error as { error?: unknown }).error
      : null;
    const status = this.readHttpStatus(error) || this.readHttpStatus(response);
    if (status === 401 || status === 403) {
      this.auth.clearSession();
      this.disconnect();
    }
  }

  private readHttpStatus(value: unknown): number {
    if (typeof value !== 'object' || value === null) {
      return 0;
    }

    if ('status' in value) {
      return Number((value as { status?: unknown }).status) || 0;
    }

    if ('xhr' in value) {
      const xhr = (value as { xhr?: { status?: unknown } }).xhr;
      return Number(xhr?.status) || 0;
    }

    return 0;
  }

  private createEcho(): void {
    if (this.echo) {
      return;
    }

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
        customHandler: (params, callback) => {
          const csrfToken = document.cookie.split('; ')
            .find((cookie) => cookie.startsWith('XSRF-TOKEN='))
            ?.slice('XSRF-TOKEN='.length);
          fetch(environment.reverb.authEndpoint, {
            method: 'POST',
            credentials: 'include',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/x-www-form-urlencoded',
              ...(csrfToken ? { 'X-XSRF-TOKEN': decodeURIComponent(csrfToken) } : {}),
            },
            body: new URLSearchParams({
              socket_id: params.socketId,
              channel_name: params.channelName,
            }),
          }).then(async (response) => {
            if (!response.ok) {
              throw new Error(`Channel authorization failed (${response.status}).`);
            }
            callback(null, await response.json());
          }).catch((error: Error) => callback(error, null));
        },
      },
    });

    const pusher = this.echo.connector.pusher;
    pusher.connection.bind('state_change', (state: { current: string }) => {
      this.isConnected = state.current === 'connected';
    });
    pusher.connection.bind('error', (error: unknown) => {
      this.isConnected = false;
      console.error('Realtime connection error:', error);
    });
  }

  disconnect(): void {
    this.fallbackSubscription?.unsubscribe();
    this.fallbackSubscription = undefined;
    this.echo?.disconnect();
    this.echo = null;
    this.connectedUserId = null;
    this.connectedAdmin = false;
    this.adminChannelAuthorized = false;
    this.publicCatalogConnected = false;
    this.publicCatalogSubscribed = false;
    this.isConnected = false;
  }
}
