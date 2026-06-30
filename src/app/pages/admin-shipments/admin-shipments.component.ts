import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  CreateShipmentRequest,
  Driver,
  Shipment,
  ShipmentService
} from '../../services/shipment.service';

@Component({
  selector: 'app-admin-shipments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-shipments.component.html',
  styleUrl: './admin-shipments.component.css'
})
export class AdminShipmentsComponent implements OnInit {
  shipments: Shipment[] = [];
  drivers: Driver[] = [];

  selectedDrivers: { [shipmentId: number]: number } = {};

  errorMessage = '';
  successMessage = '';

  newShipment: CreateShipmentRequest = {
    senderName: '',
    senderPhone: '',
    receiverName: '',
    receiverPhone: '',
    pickupAddress: '',
    deliveryAddress: '',
    weight: 0,
    type: 0,
    priority: 1
  };

  constructor(private shipmentService: ShipmentService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loadShipments();
    this.loadDrivers();
  }

  loadShipments(): void {
    this.shipmentService.getShipments().subscribe({
      next: (response) => {
        this.shipments = response;
      },
      error: (error) => {
        this.errorMessage = `Failed to load shipments. Status: ${error.status}`;
      }
    });
  }

  loadDrivers(): void {
    this.shipmentService.getDrivers().subscribe({
      next: (response) => {
        this.drivers = response.filter(driver => driver.isAvailable);
      },
      error: (error) => {
        this.errorMessage = `Failed to load drivers. Status: ${error.status}`;
      }
    });
  }

  createShipment(): void {
    this.shipmentService.createShipment(this.newShipment).subscribe({
      next: () => {
        this.successMessage = 'Shipment created successfully.';
        this.errorMessage = '';

        this.newShipment = {
          senderName: '',
          senderPhone: '',
          receiverName: '',
          receiverPhone: '',
          pickupAddress: '',
          deliveryAddress: '',
          weight: 0,
          type: 0,
          priority: 1
        };

        this.loadShipments();
      },
      error: (error) => {
        this.errorMessage = `Failed to create shipment. Status: ${error.status}`;
      }
    });
  }

  assignDriver(shipmentId: number): void {
    const driverId = this.selectedDrivers[shipmentId];

    if (!driverId) {
      this.errorMessage = 'Please select a driver.';
      return;
    }

    this.shipmentService.assignDriver(shipmentId, driverId).subscribe({
      next: () => {
        this.successMessage = 'Driver assigned successfully.';
        this.errorMessage = '';
        this.loadShipments();
      },
      error: (error) => {
        this.errorMessage = `Failed to assign driver. Status: ${error.status}`;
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