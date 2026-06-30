import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface TrackingHistory {
  status: string;
  notes: string;
  changedAt: string;
}

export interface TrackingResult {
  id: number;
  trackingNumber: string;
  receiverName: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: string;
  history: TrackingHistory[];
}

export interface AddressChangeRequest {
  shipmentId: number;
  requestedDeliveryAddress: string;
  reason: string;
}

@Injectable({
  providedIn: 'root'
})
export class TrackingService {
  private trackingUrl = 'http://localhost:5292/api/Tracking';
  private addressChangeUrl = 'http://localhost:5292/api/AddressChangeRequests';

  constructor(private http: HttpClient) {}

  trackShipment(trackingNumber: string): Observable<TrackingResult> {
    return this.http.get<TrackingResult>(
      `${this.trackingUrl}/${trackingNumber.trim()}`
    );
  }

  requestAddressChange(request: AddressChangeRequest): Observable<object> {
    return this.http.post(this.addressChangeUrl, request);
  }
}