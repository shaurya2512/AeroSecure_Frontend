import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-anamoly-details',
  imports: [CommonModule, FormsModule],
  templateUrl: './anamoly-details.html',
  styleUrl: './anamoly-details.scss',
})
export class AnomalyDetails {
  @Input() selectedStatus: string = 'ALL';

  anomalies = [
    {
      system: 'Landing Gear',
      aircraft: 'Tail N02',
      description: 'Abnormal load detected on actuator',
      severity: 'CRITICAL',
    },
    {
      system: 'Fuel Pump',
      aircraft: 'Tail N14',
      description: 'Temperature deviation beyond threshold',
      severity: 'WARNING',
    },
    {
      system: 'Hydraulics',
      aircraft: 'Tail N07',
      description: 'Pressure fluctuation observed',
      severity: 'HEALTHY',
    },
    {
      system: 'Avionics',
      aircraft: 'Tail N24',
      description: 'Avionics are working perfectly',
      severity: 'HEALTHY',
    },
  ];

  // filteredAnomalies = this.anomalies;

  get filteredAnomalies() {
    if (!this.selectedStatus || this.selectedStatus === 'ALL') return this.anomalies;

    return this.anomalies.filter(
      (anomaly) => anomaly.severity.toLowerCase() === this.selectedStatus.toLowerCase()
    );
  }
}
