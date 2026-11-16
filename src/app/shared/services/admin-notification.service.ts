import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AdminNotification {
  id: string;
  type: string;
  data: {
    title: string;
    message: string;
    report_id: number;
    scan_id?: number;
  };
  read_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaginatedNotifications {
  current_page: number;
  data: AdminNotification[];
  last_page: number;
  total: number;
}

@Injectable({
  providedIn: 'root',
})
export class AdminNotificationService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/admin/notifications`;

  getNotifications(page = 1, perPage = 15): Observable<PaginatedNotifications> {
    return this.http.get<PaginatedNotifications>(this.baseUrl, {
      params: { page, per_page: Math.min(perPage, 50) },
    });
  }

  getUnreadCount(): Observable<{ unread_count: number }> {
    return this.http.get<{ unread_count: number }>(`${this.baseUrl}/unread-count`);
  }

  markAsRead(id: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/${id}/read`, {});
  }

  markAllRead(): Observable<any> {
    return this.http.post(`${this.baseUrl}/mark-all-read`, {});
  }
}
