import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { EngineerService } from '../../apis/engineerService/engineer-service';
import { EngineerData } from './engineer-model';
@Component({
  selector: 'app-engineer-dashboard',
  standalone: true, // Based on your imports list
  imports: [CommonModule, FormsModule, InputIcon, TableModule, IconField, Button],
  templateUrl: './engineer-dashboard.html',
  styleUrls: ['./engineer-dashboard.scss'],
})
export class EngineerDashboard implements OnInit {
  aircraftList = signal<EngineerData[]>([]);

  constructor(
    private engnineerService: EngineerService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.engnineerService.getAllTasks().subscribe({
      next: (data) => {
        this.aircraftList.set(data);
        this.cdr.detectChanges();
        console.log(data);
      },
      error: (err) => console.error('Error fetching tasks', err),
    });
  }

  startMaintenance(aircraft: any) {
    this.engnineerService.startTask(aircraft).subscribe({
      next: () => {
        console.log('Task Started');
        this.loadTasks();
      },
    });
  }

  completeMaintenance(aircraft: any) {
    this.engnineerService.endTask(aircraft).subscribe({
      next: () => {
        console.log('Task Completed');
        this.loadTasks();
      },
    });
  }
}
