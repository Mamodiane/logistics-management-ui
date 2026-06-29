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

export interface DeliveryProofRequest {
  receiverName: string;
  signatureName: string;
  notes: string;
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
    return this.http.get<Shipment[]>(`${this.apiUrl}/my-shipments`, {
      headers: this.getHeaders()
    });
  }

  collectShipment(shipmentId: number): Observable<object> {
    return this.http.put(`${this.apiUrl}/my-shipments/${shipmentId}/collect`, {}, {
      headers: this.getHeaders()
    });
  }

  startTransit(shipmentId: number): Observable<object> {
    return this.http.put(`${this.apiUrl}/my-shipments/${shipmentId}/in-transit`, {}, {
      headers: this.getHeaders()
    });
  }

  deliverShipment(shipmentId: number): Observable<object> {
    return this.http.put(`${this.apiUrl}/my-shipments/${shipmentId}/deliver`, {}, {
      headers: this.getHeaders()
    });
  }

  submitDeliveryProof(
    shipmentId: number,
    request: DeliveryProofRequest
  ): Observable<object> {
    return this.http.post(
      `${this.apiUrl}/my-shipments/${shipmentId}/delivery-proof`,
      request,
      {
        headers: this.getHeaders()
      }
    );
  }

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }
}