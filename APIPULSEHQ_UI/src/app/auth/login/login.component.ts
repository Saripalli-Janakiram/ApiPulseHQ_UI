import { Component, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  form: FormGroup;
  errorMessage: string | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
submit() {
  if (this.form.invalid) return;

  this.loading = true;
  this.errorMessage = null;

  const { email, password } = this.form.value;

  this.auth.login(email, password).subscribe({
    next: (res) => {
      this.loading = false;

      // Save tokens
      localStorage.setItem('token', res.token);
      localStorage.setItem('refreshToken', res.refreshToken);

      this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      this.loading = false;

      this.errorMessage =
        err.error?.error ||
        err.error?.message ||
        'Login failed';

      this.cdr.detectChanges(); // keep your popup behavior
    }
  });
}
  closePopup() {
    this.errorMessage = null;
  }
}
