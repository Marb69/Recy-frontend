
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

import { environment } from '../../../environments/environment';
import { RealtimeBroadcastService } from '../realtime/realtime-broadcast.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const realtime = inject(RealtimeBroadcastService);
  const document = inject(DOCUMENT);
  const isApiRequest = request.url.startsWith(environment.apiUrl);

  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  if (isApiRequest) {
    const xsrfCookie = document.cookie.split('; ')
      .find((cookie) => cookie.startsWith('XSRF-TOKEN='))
      ?.slice('XSRF-TOKEN='.length);
    if (xsrfCookie && !['GET', 'HEAD', 'OPTIONS'].includes(request.method)) {
      headers['X-XSRF-TOKEN'] = decodeURIComponent(xsrfCookie);
    }
    if (realtime.socketId) {
      headers['X-Socket-ID'] = realtime.socketId;
    }
  }

  const updatedRequest = request.clone({
    setHeaders: headers,
    withCredentials: isApiRequest || request.url.startsWith(environment.apiUrl.replace(/\/api\/v1\/?$/, '')),
  });

  return next(updatedRequest);
};
