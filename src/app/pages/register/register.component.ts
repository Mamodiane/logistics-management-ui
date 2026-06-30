import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';
  role = 2;

  errorMessage = '';
  successMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    if (this.role === 0) {
      this.errorMessage = 'Admin registration is not allowed.';
      return;
    }

    this.authService.register({
      firstName: this.firstName.trim(),
      lastName: this.lastName.trim(),
      email: this.email.trim(),
      password: this.password,
      role: Number(this.role)
    }).subscribe({
      next: () => {
        this.successMessage = 'Account registered successfully. You can now login.';

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1000);
      },
     error: (error: HttpErrorResponse) => {
  this.errorMessage =
    typeof error.error === 'string'
      ? error.error
      : 'Registration failed.';
}
    });
  }
}