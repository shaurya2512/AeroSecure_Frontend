import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ComplianceService } from '../../apis/compliance/compliance-service';
import { ComplianceRecord } from './compliance.model';
import { NewComplianceRecord } from './newMaintenance.model';
import {
  FormControl,
  FormGroup,
  FormsModule,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'app-compliance-safetyaudits',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './compliance-safetyaudits.html',
  styleUrl: './compliance-safetyaudits.scss',
})
export class ComplianceSafetyaudits {
  constructor(private complianceService: ComplianceService) {}

  complianceRecord = signal<ComplianceRecord[]>([]);
  newMaintenanceCompleted = signal<NewComplianceRecord[]>([]);
  statsCompliance = signal<any>({});

  totalAudits: number = 0;
  totalNc: number = 0;
  totalCr: number = 0;
  compliancePercent: string = '0%';

  currentPage = signal<number>(0);
  totalPages = signal<number>(0);
  pageSize: number = 8;

  complianceForm = new FormGroup({
    aircraftId: new FormControl('', Validators.required),
    maintenanceId: new FormControl('', Validators.required),
    status: new FormControl('', Validators.required),
    remarks: new FormControl('', Validators.required),
  });

  data: any;
  isHidden = false;

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.complianceService.getComplianceRecord(this.currentPage(), this.pageSize).subscribe({
      next: (response) => {
        this.complianceRecord.set(response.content);
        this.totalPages.set(response.totalPages);
      },
      error: (err) => {
        console.error('API Error: ', err);
      },
    });

    this.complianceService.getNewMaintenance().subscribe({
      next: (data) => this.newMaintenanceCompleted.set(data),
    });

    this.complianceService.getStatsCompliance().subscribe({
      next: (data: any) => {
        this.statsCompliance.set(data);
        this.totalAudits = data.totalCount || 0;
        this.totalCr = data.countByStatus['COMPLIANT'] || 0;
        this.totalNc = data.countByStatus['NON_COMPLIANT'] || 0;

        if (this.totalAudits > 0) {
          const percent = Math.round((this.totalCr / this.totalAudits) * 100);
          this.compliancePercent = `${percent}%`;
        } else {
          this.compliancePercent = '0%';
        }
      },
    });
  }

  goToNextPage() {
    if (this.currentPage() < this.totalPages() - 1) {
      this.currentPage.update((page) => page + 1);
      this.loadData();
    }
  }

  goToPreviousPage() {
    if (this.currentPage() > 0) {
      this.currentPage.update((page) => page - 1);
      this.loadData();
    }
  }

  closePopup() {
    this.isHidden = false;
  }

  submitAudit() {
    this.data = this.complianceForm.getRawValue();

    this.complianceService.addCompliance(this.data).subscribe({
      next: (response) => console.log('Success!', response),
      error: (err) => console.log('Oops!', err),
    });

    setTimeout(() => {
      this.currentPage.set(0);
      this.loadData();
    }, 300);

    this.complianceForm.reset();
    this.data = [];
  }

  showToggle(selectedTask?: any) {
    this.isHidden = true;

    if (selectedTask) {
      this.complianceForm.patchValue({
        aircraftId: selectedTask.aircraftId,
        maintenanceId: selectedTask.maintenanceId,
      });

      this.complianceForm.get('aircraftId')?.disable();
      this.complianceForm.get('maintenanceId')?.disable();
    } else {
      this.complianceForm.reset();
      this.complianceForm.get('aircraftId')?.enable();
      this.complianceForm.get('maintenanceId')?.enable();
    }
  }
}
