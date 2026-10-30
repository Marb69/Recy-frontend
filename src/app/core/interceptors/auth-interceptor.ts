
import { HttpInterceptorFn } from '@angular/common/http';

import { environment } from '../../../environments/environment';

const TOKEN_KEY = 'recyclens_access_token';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const isApiRequest = request.url.startsWith(environment.apiUrl);

  const isPublicAuthRequest =
    /\/auth\/(login|register)(\?.*)?$/.test(request.url);

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (isApiRequest && !isPublicAuthRequest) {
    const token = localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY);

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const updatedRequest = request.clone({
    setHeaders: headers,
  });

  return next(updatedRequest);
};
