import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {

  form: FormGroup;
  message: string | null = null;

  constructor(private fb: FormBuilder, private auth: AuthService) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [''] // optional
    });

    this.loadUser();
  }

  loadUser() {
    this.auth.getProfile().subscribe((user: any) => {
      this.form.patchValue({
        username: user.username,
        email: user.email
      });
    });
  }

  save() {
    if (this.form.invalid) return;

    this.auth.updateProfile(this.form.value).subscribe({
      next: () => this.message = 'Profile updated successfully',
      error: () => this.message = 'Failed to update profile'
    });
  }
}
