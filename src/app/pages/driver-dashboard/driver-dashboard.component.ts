import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DriverService, Shipment } from '../../services/driver.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-driver-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule],
  templateUrl: './driver-dashboard.component.html',
  styleUrl: './driver-dashboard.component.css'
})
export class DriverDashboardComponent implements OnInit {
  shipments: Shipment[] = [];
  errorMessage = '';

  proofForms: {
    [shipmentId: number]: {
      receiverName: string;
      signatureName: string;
      notes: string;
    }
  } = {};

  constructor(private driverService: DriverService) {}

  ngOnInit(): void {
    this.loadShipments();
  }

  loadShipments(): void {
    this.driverService.getMyShipments().subscribe({
      next: (response) => {
        this.shipments = response;

        this.shipments.forEach((shipment) => {
          if (!this.proofForms[shipment.id]) {
            this.proofForms[shipment.id] = {
              receiverName: shipment.receiverName,
              signatureName: '',
              notes: ''
            };
          }
        });
      },
      error: (error) => {
        this.errorMessage = `Failed to load assigned shipments. Status: ${error.status}`;
      }
    });
  }

  collect(id: number): void {
    this.driverService.collectShipment(id).subscribe(() => {
      this.loadShipments();
    });
  }

  startTransit(id: number): void {
    this.driverService.startTransit(id).subscribe(() => {
      this.loadShipments();
    });
  }

  deliver(id: number): void {
    this.driverService.deliverShipment(id).subscribe(() => {
      this.loadShipments();
    });
  }

  submitProof(id: number): void {
    const proof = this.proofForms[id];

    if (!proof.receiverName || !proof.signatureName) {
      this.errorMessage = 'Receiver name and signature name are required.';
      return;
    }

    this.driverService.submitDeliveryProof(id, proof).subscribe({
      next: () => {
        this.errorMessage = '';
        this.loadShipments();
      },
      error: (error) => {
        this.errorMessage = `Failed to submit delivery proof. Status: ${error.status}`;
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
  displayedColumns: string[] = [
  'trackingNumber',
  'senderName',
  'receiverName',
  'pickupAddress',
  'deliveryAddress',
  'weight',
  'status',
  'action'
];
}