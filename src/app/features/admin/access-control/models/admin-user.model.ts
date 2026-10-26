export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  created_at: string;
}

export interface AdminUserSummary {
  total: number;
  administrators: number;
  users: number;
}

export interface AdminUserFilters {
  search?: string;
  role?: string;
  page?: number;
  per_page?: number;
}

export interface AdminUserFormData {
  name: string;
  email: string;
  password?: string;
  password_confirmation?: string;
  role: 'admin' | 'user';
}
