import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-logout',
  standalone: true,
  template: ''
})
export class LogoutComponent {

  constructor(private auth: AuthService, private router: Router) {
    this.auth.logout().subscribe({
      next: () => this.finish(),
      error: () => this.finish()
    });
  }

  finish() {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    this.router.navigate(['/auth/login']);
  }
}
