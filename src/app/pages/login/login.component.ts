import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login(): void {
    console.log('Email:', this.email);
    console.log('Password:', this.password);

    this.authService.login({
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: (response) => {
  console.log('Login response:', response);

  this.authService.saveToken(response.token);

  // Save user information
  localStorage.setItem('role', response.role);
  localStorage.setItem('email', response.email);

  if (response.role === 'Admin') {
    this.router.navigate(['/admin-dashboard']);
  } else if (response.role === 'Driver') {
    this.router.navigate(['/driver-dashboard']);
  } else {
    this.router.navigate(['/track']);
  }
},
      error: (error: HttpErrorResponse) => {
        console.log('Login error:', error);
        this.errorMessage = 'Invalid email or password';
      }
    });
  }
}