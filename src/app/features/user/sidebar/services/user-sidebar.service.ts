import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, map, tap } from 'rxjs';
import { AuthService, AuthUser } from '../../../../core/auth/auth.service';
import { SidebarAccount } from '../models/sidebar-account.model';

@Injectable({ providedIn: 'root' })
export class UserSidebarService {
  private readonly auth = inject(AuthService);
  private readonly accountSubject = new BehaviorSubject<SidebarAccount | null>(null);
  readonly account$ = this.accountSubject.asObservable();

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
      tap((account) => this.accountSubject.next(account)),
    );
  }

  updateAccount(user: AuthUser): void {
    this.accountSubject.next({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      is_admin: user.is_admin,
    });
  }

  clearAccount(): void {
    this.accountSubject.next(null);
  }
}
