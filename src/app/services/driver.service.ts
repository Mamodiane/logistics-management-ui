import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Shipment {
  id: number;
  trackingNumber: string;
  senderName: string;
  receiverName: string;
  pickupAddress: string;
  deliveryAddress: string;
  weight: number;
  status: number;
}

@Injectable({
  providedIn: 'root'
})
export class DriverService {
  private apiUrl = 'http://localhost:5292/api/Drivers';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getMyShipments(): Observable<Shipment[]> {
    const token = this.authService.getToken();

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<Shipment[]>(`${this.apiUrl}/my-shipments`, { headers });
  }
}