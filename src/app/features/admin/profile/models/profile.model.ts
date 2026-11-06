import { AuthUser } from '../../../../core/auth/auth.service';

export interface ProfileUpdatePayload {
  name: string;
  email: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  password: string;
  password_confirmation: string;
}

export interface ProfileUpdateResponse {
  message?: string;
  user?: AuthUser;
}

export interface ChangePasswordResponse {
  message?: string;
}
