
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  // Login API
  login(credentials: AuthRequest): Observable<AuthResponse> {

    return this.http.post<AuthResponse>(
      `${this.apiUrl}/login`,
      credentials
    ).pipe(
      tap(response => {

        // Store login details for current browser session
        sessionStorage.setItem('token', response.token);
        sessionStorage.setItem('username', response.username);
        sessionStorage.setItem('email', response.email);
        sessionStorage.setItem('role', response.role);

      })
    );
  }

  // Get JWT token
  getToken(): string | null {
    return sessionStorage.getItem('token');
  }

  // Get logged-in user's role
  getRole(): string | null {
    return sessionStorage.getItem('role');
  }

  // Get username
  getUsername(): string | null {
    return sessionStorage.getItem('username');
  }

  // Check whether a token exists
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Logout
  logout(): void {
    sessionStorage.clear();
  }

}
