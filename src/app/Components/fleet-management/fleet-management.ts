import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../../apis/data-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fleet-management',
  imports: [FormsModule, CommonModule],
  templateUrl: './fleet-management.html',
  styleUrl: './fleet-management.scss',
})
export class FleetManagement implements OnInit {
  aircraftDetails: any;
  maintenanceRequired: string = ''; //yes or no radio button variable
  showToast: boolean = false;

  //form fields in the fleet management form section
  issueArea: string = '';
  severityLevel: string = '';
  remarks: string = '';

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const aircraftId = this.route.snapshot.paramMap.get('aircraftId');

    if (aircraftId) {
      this.aircraftDetails = this.dataService.getAircraftById(aircraftId);
    }
  }

  onSubmit() {
    if (this.maintenanceRequired === 'yes') {
      this.dataService.updateAircraftStatus(this.aircraftDetails.aircraftId, 'UNDER_MAINTENANCE');
      const fleetData = {
        aircraftId: this.aircraftDetails.aircraftId,
        issueArea: this.issueArea,
        severityLevel: this.severityLevel,
        remarks: this.remarks,
      };

      this.dataService.sendToMaintenance(fleetData).subscribe({
        next: (res: any) => {
          this.showToast = true;
          setTimeout(() => {
            this.showToast = false;
            this.router.navigate(['/air-reg']);
          }, 2000);
        },
        error: (err: any) => console.error('Maintenance save failed', err),
      });
    }
  }
}
