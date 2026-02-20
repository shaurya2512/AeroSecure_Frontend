import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MaintenanceService } from '../../apis/maintenance/maintenance-service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboard {
  adminName = '';

  constructor(private DataServe: MaintenanceService) {}

  ngOnInit() {
    this.adminName = this.DataServe.update();
  }
}
