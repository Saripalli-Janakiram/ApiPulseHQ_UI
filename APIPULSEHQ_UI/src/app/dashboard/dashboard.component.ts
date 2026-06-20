import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {

  stats = [
    { label: 'Total APIs', value: 42, icon: '🔌' },
    { label: 'Active Monitors', value: 18, icon: '📡' },
    { label: 'Alerts Today', value: 3, icon: '⚠️' },
    { label: 'Uptime', value: '99.7%', icon: '📈' }
  ];

  recentActivity = [
    { message: 'API Health Check completed', time: '2 mins ago' },
    { message: 'New monitor added: Auth Service', time: '10 mins ago' },
    { message: 'Alert resolved: Payment API', time: '1 hour ago' },
    { message: 'User logged in', time: '2 hours ago' }
  ];
}
