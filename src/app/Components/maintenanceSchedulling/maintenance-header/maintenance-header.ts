import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../../apis/data-service';

@Component({
  selector: 'app-maintenance-header',
  imports: [CommonModule, FormsModule],
  templateUrl: './maintenance-header.html',
  styleUrl: './maintenance-header.scss',
})
export class MaintenanceHeader implements OnInit {
  constructor(private data: DataService) {}
  idData: any = [];
  statusData: any = [];
  toggleState() {
    this.data.toggleState();
  }

  ngOnInit() {
    this.idData = this.data.aircraftIds();
    this.statusData = this.data.statusName();
  }

  idValue: number = 0;
  statusValue = '';
}
