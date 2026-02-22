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

  ngOnInit() {
    this.complianceService.getComplianceRecord().subscribe({
      next: (data) => {
        this.complianceRecord.set(data);
      },
    });

    this.complianceService.getNewMaintenance().subscribe({
      next: (data) => {
        this.newMaintenanceCompleted.set(data);
      },
    });

    this.complianceService.getStatsCompliance().subscribe({
      next: (data: any) => {
        this.statsCompliance.set(data);

        this.totalAudits = data.totalCount || 0;

        this.totalCr = data.countByStatus['Compliant'] || 0;
        this.totalNc = data.countByStatus['Non-Compliant'] || 0;

        if (this.totalAudits > 0) {
          const percent = Math.round((this.totalCr / this.totalAudits) * 100);
          this.compliancePercent = `${percent}%`;
        } else {
          this.compliancePercent = '0%';
        }
      },
    });
  }

  complianceForm = new FormGroup({
    aircraftId: new FormControl('', Validators.required),
    maintenanceId: new FormControl('', Validators.required),
    status: new FormControl('', Validators.required),
    remarks: new FormControl('', Validators.required),
  });

  data: any;

  isHidden = false;
  showToggle() {
    this.isHidden = true;
  }

  closePopup() {
    this.isHidden = false;
  }

  submitAudit() {
    this.data = this.complianceForm.value;
    this.complianceService.addCompliance(this.data).subscribe({
      next: (response) => console.log('Success!', response),
      error: (err) => console.log('Oops!', err),
    });
    setTimeout(() => {
      this.complianceService.getComplianceRecord().subscribe({
        next: (data) => {
          this.complianceRecord.set(data);
        },
      });

      this.complianceService.getNewMaintenance().subscribe({
        next: (data) => {
          this.newMaintenanceCompleted.set(data);
        },
      });

      this.complianceService.getStatsCompliance().subscribe({
        next: (data: any) => {
          this.statsCompliance.set(data);

          this.totalAudits = data.totalCount || 0;

          this.totalCr = data.countByStatus['Compliant'] || 0;
          this.totalNc = data.countByStatus['Non-Compliant'] || 0;

          if (this.totalAudits > 0) {
            const percent = Math.round((this.totalCr / this.totalAudits) * 100);
            this.compliancePercent = `${percent}%`;
          } else {
            this.compliancePercent = '0%';
          }
        },
      });
    }, 300);
    this.complianceForm.reset();
    this.data = [];
  }

  maintenanceID = 'MAINT-001';
  aircraftId = 'A320-NEO';
  isActive = 'active';
  dateOfAudit = '24 Apr 2025';
  isCompliant = 'compliant';
}
