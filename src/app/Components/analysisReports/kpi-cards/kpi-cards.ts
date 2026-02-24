import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select'; // The updated import
import { HttpClient } from '@angular/common/http';
import { AnalyticsService } from '../../../apis/analytics/analytics-service';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-kpi-cards',
  standalone: true,
  imports: [CommonModule, FormsModule, SelectModule, ChartModule],
  templateUrl: './kpi-cards.html',
  styleUrl: './kpi-cards.scss',
})
export class KpiCards implements OnInit {
  constructor(
    private analyticService: AnalyticsService,
    private http: HttpClient,
  ) {}

  aircraftOptions: any[] = [];
  selectedAircraft: any = null;
  overallAverageDownTime = signal<any>('');

  //SIGNALS FOR THE CHART
  fleetDowntimeData = signal<any>({});
  fleetDowntimeOptions = signal<any>({});

  //ADD THESE NEW SIGNALS
  fleetMtbfData = signal<any>({});
  fleetMtbfOptions = signal<any>({});

  downtime = signal<string>('0 hrs');
  activeAircrafts = signal<string>('Active Aircrafts');
  compliance = signal<string>('0%');

  kpis = computed(() => [
    { title: 'Downtime', value: this.downtime(), color: 'blue' },
    { title: 'Active Aircrafts', value: this.activeAircrafts(), color: 'green' },
    { title: 'Compliance Score', value: this.compliance(), color: 'yellow' },
  ]);

  ngOnInit() {
    this.loadAircraftList();
    this.fetchOverallAverageDownTime();
    this.loadChartData();
  }

  loadAircraftList() {
    this.analyticService.getAircraftForDropdown().subscribe({
      next: (data) => {
        this.aircraftOptions = data;
      },
      error: (err) => {
        console.error('Failed to load aircrafts', err);
      },
    });
  }

  onAircraftChange(event: any) {
    const aircraftId = event.value;
    if (aircraftId) {
      this.fetchAnalytics(aircraftId);
    }
  }

  fetchAnalytics(aircraftId: string) {
    console.log('Fetching live analytics for:', aircraftId);
    setTimeout(() => {
      this.analyticService.getKpiData(this.selectedAircraft.value).subscribe({
        next: (data) => {
          this.downtime.set(data.downtime || '0 hrs');
          this.activeAircrafts.set(data.activeAircrafts || '0 Active');
          console.log(data);
          this.compliance.set(data.compliance || '0 %');
        },
        error: (err) => {
          console.error('Error fetching analytics:', err);
        },
      });
    });
  }

  // fetchOverallAverageDownTime() {
  //   this.analyticService.getOverallAverageDownTime().subscribe({
  //     next: (rawData: string) => {
  //       const cleanValue = rawData.replace('{"downtime : ":"', '').replace('"}', '').trim();
  //       //{"downtime : ":"0.31 hrs"
  //       console.log('cleaned data:', cleanValue);

  //       this.downtime.set(cleanValue);
  //       this.activeAircrafts.set(rawData);
  //       console.log(rawData);
  //       this.compliance.set('0 %');
  //     },
  //     error: (err) => console.error('Fetch error:', err),
  //   });
  // }

  fetchOverallAverageDownTime() {
    this.analyticService.getOverallAverageDownTime().subscribe({
      next: (rawData: string) => {
        // 1. Convert the raw text string into a real JavaScript object
        const parsedData = JSON.parse(rawData);

        console.log('Parsed data object:', parsedData);

        // 2. Set the signals by picking the exact keys from the object
        // Note: Because your backend key literally has spaces and a colon ("downtime : "),
        // we have to use bracket notation to read it.
        this.downtime.set(parsedData['downtime : '] || '0 hrs');

        // 3. Set the active aircrafts
        this.activeAircrafts.set(parsedData.activeAircrafts || '0');

        this.compliance.set(parsedData.compliance || '0%');
      },
      error: (err) => console.error('Fetch error:', err),
    });
  }
  // --- NEW METHOD FOR CLEAN DATA FETCHING ---
  loadChartData() {
    this.analyticService.getFleetChartData().subscribe({
      next: (data: any[]) => {
        // Break the clean JSON array into separate arrays for Chart.js
        const labels = data.map((item) => item.aircraftId);
        const downtimes = data.map((item) => item.downtime || 0);
        const compliances = data.map((item) => item.complianceScore || 0);
        const mtbfs = data.map((item) => item.mtbf || 0);

        this.initChart(labels, downtimes, compliances, mtbfs);
      },
      error: (err) => console.error('Error loading chart data from backend', err),
    });
  }

  // METHOD TO CONFIGURE THE CHART
  initChart(
    labels: string[],
    downtimeData: number[],
    complianceData: number[],
    mtbfData: number[],
  ) {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = '#ebedef';
    const textColorSecondary = '#a0a7b5';
    const surfaceBorder = 'rgba(255, 255, 255, 0.1)';

    // DOWNTIME CHART CONFIGURATION (LINE CHART)
    this.fleetDowntimeData.set({
      //  Using the time from your generated_date column
      labels: labels,
      datasets: [
        {
          label: 'Downtime Trend (Hours)',
          data: downtimeData,
          fill: false,
          borderColor: '#4285F4',
          tension: 0.4,
          pointBackgroundColor: '#4285F4',
        },
        {
          label: 'Compliance Trend (%)',
          data: complianceData,
          fill: false,
          borderColor: '#0F9D58',
          tension: 0.4,
          pointBackgroundColor: '#0F9D58',
        },
      ],
    });

    this.fleetDowntimeOptions.set({
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: { legend: { labels: { color: textColor } } },
      scales: {
        x: { ticks: { color: textColorSecondary }, grid: { color: surfaceBorder } },
        y: { ticks: { color: textColorSecondary }, grid: { color: surfaceBorder } },
      },
    });

    this.fleetMtbfData.set({
      labels: labels,
      datasets: [
        {
          label: 'MTBF (Hours)',
          backgroundColor: [
            'rgba(217, 119, 6, 0.2)',
            'rgba(6, 182, 212, 0.2)',
            'rgba(100, 116, 139, 0.2)',
            'rgba(139, 92, 246, 0.2)',
          ],
          borderColor: ['#d97706', '#06b6d4', '#64748b', '#8b5cf6'],
          borderWidth: 1,
          data: mtbfData,
        },
      ],
    });

    this.fleetMtbfOptions.set({
      maintainAspectRatio: false,
      aspectRatio: 0.8,
      plugins: { legend: { labels: { color: textColor } } },
      scales: {
        x: {
          ticks: { color: textColorSecondary },
          grid: { color: surfaceBorder, drawBorder: false },
        },
        y: {
          ticks: { color: textColorSecondary },
          grid: { color: surfaceBorder, drawBorder: false },
          title: { display: true, text: 'Hours', color: textColorSecondary },
          min: 0,
        },
      },
    });
  }
}
