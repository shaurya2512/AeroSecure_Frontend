import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-kpi-cards',
  imports: [CommonModule],
  templateUrl: './kpi-cards.html',
  styleUrl: './kpi-cards.scss',
})
export class KpiCards {
  kpis = [
    {
      title: 'Fleet Availability',
      value: '94.25%',
      color: 'blue',
    },
    {
      title: 'MTBF',
      value: '850 hrs',
      color: 'green',
    },
    {
      title: 'AOG Risks',
      value: 'LOW(2)',
      color: 'yellow',
    },
  ];
}
