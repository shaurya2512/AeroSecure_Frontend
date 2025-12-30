import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KpiCards } from '../kpi-cards/kpi-cards';
import { SensorHeatmap } from '../sensor-heatmap/sensor-heatmap';
import { AnomalyDetails } from '../anamoly-details/anamoly-details';

@Component({
  selector: 'app-all-analysis',
  imports: [KpiCards, SensorHeatmap, AnomalyDetails],
  templateUrl: './all-analysis.html',
  styleUrl: './all-analysis.scss',
})
export class AllAnalysis {
  currentStatus: string = '';

  onStatusChange(status: string) {
    this.currentStatus = status;
    // console.log('Selected Status',status);
  }
}
