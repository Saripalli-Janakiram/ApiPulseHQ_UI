import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})
export class ForgotPasswordComponent {
   email = '';
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private auth: AuthService) {}

  submit() {
    this.successMessage = '';
    this.errorMessage = '';

    if (!this.email) {
      this.errorMessage = 'Email is required';
      return;
    }

    this.loading = true;

    this.auth.forgotPassword(this.email).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Password reset link sent to your email';
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Unable to send reset link';
      }
    });
  }
}
