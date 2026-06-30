import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Shipment {
  id: number;
  trackingNumber: string;
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  weight: number;
  type: number;
  priority: number;
  status: number;
  driverId?: number;
}

export interface Driver {
  id: number;
  fullName: string;
  phoneNumber: string;
  licenseNumber: string;
  isAvailable: boolean;
}

export interface CreateShipmentRequest {
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  weight: number;
  type: number;
  priority: number;
}

@Injectable({
  providedIn: 'root'
})
export class ShipmentService {
  private shipmentsUrl = 'http://localhost:5292/api/Shipments';
  private driversUrl = 'http://localhost:5292/api/Drivers';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getShipments(): Observable<Shipment[]> {
    return this.http.get<Shipment[]>(this.shipmentsUrl, {
      headers: this.getHeaders()
    });
  }

  getDrivers(): Observable<Driver[]> {
    return this.http.get<Driver[]>(this.driversUrl, {
      headers: this.getHeaders()
    });
  }

  createShipment(request: CreateShipmentRequest): Observable<Shipment> {
    return this.http.post<Shipment>(this.shipmentsUrl, request, {
      headers: this.getHeaders()
    });
  }

  assignDriver(shipmentId: number, driverId: number): Observable<object> {
    return this.http.put(
      `${this.shipmentsUrl}/${shipmentId}/assign-driver/${driverId}`,
      {},
      { headers: this.getHeaders() }
    );
  }

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }
}