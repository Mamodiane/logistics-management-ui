import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  email: string;
  role: string;
}

interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: number;
}

export interface PendingDriver {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: number;
  status: number;
  createdDate: string;
}

export interface ApproveDriverRequest {
  phoneNumber: string;
  licenseNumber: string;
  isAvailable: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5292/api/Auth';

  constructor(private http: HttpClient) {}

  // Login
  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request);
  }

  // Register
 register(request: RegisterRequest): Observable<string> {
  return this.http.post(`${this.apiUrl}/register`, request, {
    responseType: 'text'
  });
}
  // Save JWT
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  // Get JWT
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Logout
  logout(): void {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('email');
}

// Get headers with JWT
getPendingDrivers(): Observable<PendingDriver[]> {
  const token = this.getToken();

  return this.http.get<PendingDriver[]>(`${this.apiUrl}/pending-drivers`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}

approveDriver(userId: number, request: ApproveDriverRequest): Observable<string> {
  const token = this.getToken();

  return this.http.post(`${this.apiUrl}/approve-driver/${userId}`, request, {
    headers: {
      Authorization: `Bearer ${token}`
    },
    responseType: 'text'
  });
}

}