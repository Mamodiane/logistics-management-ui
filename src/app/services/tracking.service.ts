import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface TrackingHistory {
  status: string;
  notes: string;
  changedAt: string;
}

export interface TrackingResult {
  trackingNumber: string;
  receiverName: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: string;
  history: TrackingHistory[];
}

@Injectable({
  providedIn: 'root'
})
export class TrackingService {
  private apiUrl = 'http://localhost:5292/api/Tracking';

  constructor(private http: HttpClient) {}

  trackShipment(trackingNumber: string): Observable<TrackingResult> {
    return this.http.get<TrackingResult>(
      `${this.apiUrl}/${trackingNumber.trim()}`
    );
  }
}