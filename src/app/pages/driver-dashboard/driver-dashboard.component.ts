import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { DriverService, Shipment } from '../../services/driver.service';

@Component({
  selector: 'app-driver-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './driver-dashboard.component.html',
  styleUrl: './driver-dashboard.component.css'
})
export class DriverDashboardComponent implements OnInit {
  shipments: Shipment[] = [];
  errorMessage = '';

  constructor(private driverService: DriverService) {}

  ngOnInit(): void {
    this.driverService.getMyShipments().subscribe({
      next: (response) => {
        this.shipments = response;
      },
      error: (error) => {
  console.log('Driver shipments error:', error);
  this.errorMessage = `Failed to load assigned shipments. Status: ${error.status}`;
}
    });
  }

  getStatusName(status: number): string {
    switch (status) {
      case 0: return 'Pending';
      case 1: return 'Assigned';
      case 2: return 'Collected';
      case 3: return 'In Transit';
      case 4: return 'Delivered';
      case 5: return 'Failed Delivery';
      case 6: return 'Returned';
      case 7: return 'Cancelled';
      default: return 'Unknown';
    }
  }
}