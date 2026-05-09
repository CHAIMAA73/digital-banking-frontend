import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const appHttpInterceptor: HttpInterceptorFn = (request, next) => {
  const authService = inject(AuthService);

  console.log("*****");
  console.log(request.url);

  if (!request.url.includes('/auth/login')) {
    let newRequest = request.clone({
      headers: request.headers.set(
        'Authorization',
        'Bearer ' + authService.accessToken
      )
    });
    return next(newRequest);
  } else {
    return next(request);
  }
};