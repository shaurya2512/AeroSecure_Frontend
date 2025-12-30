import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-compliance-safetyaudits',
  imports: [CommonModule, FormsModule],
  templateUrl: './compliance-safetyaudits.html',
  styleUrl: './compliance-safetyaudits.scss',
})
export class ComplianceSafetyaudits {
  @Input() compli: { date: string; status: string; remarks: string }[] = [
    { date: '2023-01-01', status: 'Compliant', remarks: 'All good' },
    { date: '2023-02-01', status: 'Non_Compliant', remarks: 'Minor issues' },
    { date: '2023-01-01', status: 'Compliant', remarks: 'All good' },
    { date: '2023-02-01', status: 'Non_Compliant', remarks: 'Minor issues' },
    { date: '2023-01-01', status: 'Compliant', remarks: 'All good' },
    { date: '2023-02-01', status: 'Non_Compliant', remarks: 'Minor issues' },
    { date: '2023-02-01', status: 'Non_Compliant', remarks: 'Minor issues' },
    { date: '2023-02-01', status: 'Non_Compliant', remarks: 'Minor issues' },
  ];

  newAudit = {
    date: '',
    status: 'Compliant',
    remarks: '',
  };

  isHidden = false;
  showToggle() {
    this.isHidden = true;
  }
  isManuHidden = false;
  showManuToggle() {
    this.isManuHidden = true;
  }

  closePopup() {
    this.isHidden = false;
    this.isManuHidden = false;
  }

  submitAudit() {
    this.compli.unshift({
      date: this.newAudit.date,
      status: this.newAudit.status,
      remarks: this.newAudit.remarks,
    });

    this.newAudit = {
      date: '',
      status: 'Compliant',
      remarks: '',
    };

    this.closePopup();
  }

  aircraftId = 'A320-NEO';
  isActive = 'active';
  dateOfAudit = '24 Apr 2025';
  isCompliant = 'compliant';
  totalAudits = '18';
  totalNc = '2';
  totalCr = '32';
  compliancePercent = '88%';
}
