import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5111/auth'; // update if needed

  constructor() {}

  // -------------------------------
  // SSR-SAFE CHECK
  // -------------------------------
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  // -------------------------------
  // TOKEN METHODS (SSR SAFE)
  // -------------------------------
  saveToken(token: string): void {
    if (!this.isBrowser()) return;
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    if (!this.isBrowser()) return null;
    return localStorage.getItem('token');
  }

  removeToken(): void {
    if (!this.isBrowser()) return;
    localStorage.removeItem('token');
  }

  // -------------------------------
  // AUTH API CALLS
  // -------------------------------
login(email: string, password: string) {
  return this.http.post<any>(`${this.apiUrl}/login`, { email, password })
    .pipe(
      tap(res => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('refreshToken', res.refreshToken);
      })
    );
}
 register(data: any) {
  return this.http.post(`${this.apiUrl}/register`, data);
}


  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(data: { token: string; password: string }) {
  return this.http.post(`${this.apiUrl}/reset-password`, data);
}

  // logout(): void {
  //   this.removeToken();
  // }

  // -------------------------------
  // USER STATUS
  // -------------------------------
  isLoggedIn(): boolean {
    return !!this.getToken();
  }


  //profile pages

  getProfile() {
  return this.http.get(`${this.apiUrl}/me`);
}

logout() {
  this.removeToken();
  return this.http.post(`${this.apiUrl}/logout`, {});
}

updateProfile(data: any) {
  return this.http.put(`${this.apiUrl}/update-profile`, data);
}

getCurrentUser() {
  return this.http.get<any>(`${this.apiUrl}/me`);
}
}
