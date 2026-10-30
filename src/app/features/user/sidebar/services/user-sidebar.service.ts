import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AuthService } from '../../../../core/auth/auth.service';
import { SidebarAccount } from '../models/sidebar-account.model';

@Injectable({ providedIn: 'root' })
export class UserSidebarService {
  private readonly auth = inject(AuthService);

  /** Reuse Laravel's authenticated /auth/me endpoint and existing auth interceptor. */
  getAccount(): Observable<SidebarAccount> {
    return this.auth.getCurrentUser().pipe(
      map((user): SidebarAccount => ({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_admin: user.is_admin,
      })),
    );
  }
}
