import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TrackingResult, TrackingService } from '../../services/tracking.service';

@Component({
  selector: 'app-client-tracking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './client-tracking.component.html',
  styleUrl: './client-tracking.component.css'
})
export class ClientTrackingComponent {
  trackingNumber = '';
  result?: TrackingResult;
  errorMessage = '';

  constructor(private trackingService: TrackingService) {}

  track(): void {
    this.result = undefined;
    this.errorMessage = '';

    this.trackingService.trackShipment(this.trackingNumber).subscribe({
      next: (response) => {
        this.result = response;
      },
      error: () => {
        this.errorMessage = 'Shipment not found';
      }
    });
  }
}