import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  AddressChangeRequest,
  AddressChangeService
} from '../../services/address-change.service';

@Component({
  selector: 'app-admin-address-requests',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-address-requests.component.html',
  styleUrl: './admin-address-requests.component.css'
})
export class AdminAddressRequestsComponent implements OnInit {
  requests: AddressChangeRequest[] = [];
  reviewNotes: { [requestId: number]: string } = {};
  errorMessage = '';
  successMessage = '';

  constructor(private addressChangeService: AddressChangeService) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.addressChangeService.getPendingRequests().subscribe({
      next: (response) => {
        this.requests = response;
      },
      error: (error) => {
        this.errorMessage = `Failed to load requests. Status: ${error.status}`;
      }
    });
  }

  approve(id: number): void {
    this.addressChangeService.approveRequest(id, {
      reviewNotes: this.reviewNotes[id] || 'Approved'
    }).subscribe(() => {
      this.successMessage = 'Request approved successfully.';
      this.loadRequests();
    });
  }

  reject(id: number): void {
    this.addressChangeService.rejectRequest(id, {
      reviewNotes: this.reviewNotes[id] || 'Rejected'
    }).subscribe(() => {
      this.successMessage = 'Request rejected successfully.';
      this.loadRequests();
    });
  }
}