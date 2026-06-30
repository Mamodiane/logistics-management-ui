import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface AddressChangeRequest {
  id: number;
  shipmentId: number;
  currentDeliveryAddress: string;
  requestedDeliveryAddress: string;
  reason: string;
  status: number;
  requestedAt: string;
  reviewedAt?: string;
  reviewNotes: string;
}

export interface ReviewAddressChangeRequest {
  reviewNotes: string;
}

@Injectable({
  providedIn: 'root'
})
export class AddressChangeService {
  private apiUrl = 'http://localhost:5292/api/AddressChangeRequests';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getPendingRequests(): Observable<AddressChangeRequest[]> {
    return this.http.get<AddressChangeRequest[]>(`${this.apiUrl}/pending`, {
      headers: this.getHeaders()
    });
  }

  approveRequest(id: number, request: ReviewAddressChangeRequest): Observable<object> {
    return this.http.put(`${this.apiUrl}/${id}/approve`, request, {
      headers: this.getHeaders()
    });
  }

  rejectRequest(id: number, request: ReviewAddressChangeRequest): Observable<object> {
    return this.http.put(`${this.apiUrl}/${id}/reject`, request, {
      headers: this.getHeaders()
    });
  }

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }
}