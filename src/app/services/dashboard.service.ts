import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface DashboardStats {
  totalShipments: number;
  pending: number;
  assigned: number;
  collected: number;
  inTransit: number;
  delivered: number;
  failedDelivery: number;
  returned: number;
  availableDrivers: number;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:5292/api/Dashboard';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getStats(): Observable<DashboardStats> {
    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<DashboardStats>(`${this.apiUrl}/stats`, { headers });
  }
}