import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TrackingResult, TrackingService } from '../../services/tracking.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-client-tracking',
  standalone: true,
  imports: [
  CommonModule,
  FormsModule,
  MatCardModule,
  MatButtonModule,
  MatInputModule
],
  templateUrl: './client-tracking.component.html',
  styleUrl: './client-tracking.component.css'
})
export class ClientTrackingComponent {
  trackingNumber = '';
  result?: TrackingResult;
  errorMessage = '';
  successMessage = '';

  requestedDeliveryAddress = '';
  reason = '';

  constructor(private trackingService: TrackingService) {}

  track(): void {
    this.result = undefined;
    this.errorMessage = '';
    this.successMessage = '';

    this.trackingService.trackShipment(this.trackingNumber).subscribe({
      next: (response) => {
        this.result = response;
      },
      error: () => {
        this.errorMessage = 'Shipment not found';
      }
    });
  }

  requestAddressChange(): void {
    if (!this.result) {
      return;
    }

    if (!this.requestedDeliveryAddress || !this.reason) {
      this.errorMessage = 'New address and reason are required.';
      return;
    }

    this.trackingService.requestAddressChange({
      shipmentId: this.result.id,
      requestedDeliveryAddress: this.requestedDeliveryAddress,
      reason: this.reason
    }).subscribe({
      next: () => {
        this.successMessage = 'Address change request submitted successfully.';
        this.errorMessage = '';
        this.requestedDeliveryAddress = '';
        this.reason = '';
      },
      error: () => {
        this.errorMessage = 'Failed to submit address change request.';
      }
    });
  }
}