import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ApproveDriverRequest,
  AuthService,
  PendingDriver
} from '../../services/auth.service';

@Component({
  selector: 'app-admin-pending-drivers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-pending-drivers.component.html',
  styleUrl: './admin-pending-drivers.component.css'
})
export class AdminPendingDriversComponent implements OnInit {
  pendingDrivers: PendingDriver[] = [];
  approveForms: { [userId: number]: ApproveDriverRequest } = {};

  errorMessage = '';
  successMessage = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadPendingDrivers();
  }

  loadPendingDrivers(): void {
    this.authService.getPendingDrivers().subscribe({
      next: (response) => {
        this.pendingDrivers = response;

        this.pendingDrivers.forEach(driver => {
          if (!this.approveForms[driver.id]) {
            this.approveForms[driver.id] = {
              phoneNumber: '',
              licenseNumber: '',
              isAvailable: true
            };
          }
        });
      },
      error: (error) => {
        this.errorMessage = `Failed to load pending drivers. Status: ${error.status}`;
      }
    });
  }

  approveDriver(userId: number): void {
    const request = this.approveForms[userId];

    if (!request.phoneNumber || !request.licenseNumber) {
      this.errorMessage = 'Phone number and license number are required.';
      return;
    }

    this.authService.approveDriver(userId, request).subscribe({
      next: () => {
        this.successMessage = 'Driver approved successfully.';
        this.errorMessage = '';
        this.loadPendingDrivers();
      },
      error: (error) => {
        this.errorMessage = `Failed to approve driver. Status: ${error.status}`;
      }
    });
  }
}