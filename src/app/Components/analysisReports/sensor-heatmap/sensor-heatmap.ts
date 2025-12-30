import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-sensor-heatmap',
  imports: [CommonModule],
  templateUrl: './sensor-heatmap.html',
  styleUrl: './sensor-heatmap.scss',
})
export class SensorHeatmap {
  @Output() selectedStatus = new EventEmitter<string>();

  onTileClick(status: string) {
    this.selectedStatus.emit(status);
  }

  systems = [
    { name: 'Engine', status: 'Warning', color: 'warning' },
    { name: 'Hydrolics', status: 'Healthy', color: 'healthy' },
    { name: 'Avionics', status: 'Healthy', color: 'healthy' },
    { name: 'Landing Gear', status: 'Critical', color: 'critical' },
  ];
}
