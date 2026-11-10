import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { AuthUser } from '../../../../core/auth/auth.service';

export interface UserProfileUpdate {
  name: string;
  email: string;
}

export interface UserPasswordChange {
  current_password: string;
  password: string;
  password_confirmation: string;
}

@Injectable({ providedIn: 'root' })
export class UserProfileService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/auth`;

  updateProfile(payload: UserProfileUpdate): Observable<{ message?: string; user?: AuthUser }> {
    return this.http.put<{ message?: string; user?: AuthUser }>(`${this.apiUrl}/profile`, payload);
  }

  changePassword(payload: UserPasswordChange): Observable<{ message?: string }> {
    return this.http.put<{ message?: string }>(`${this.apiUrl}/password`, payload);
  }
}
