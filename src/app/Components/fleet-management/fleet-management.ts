import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
//import { DataService } from '../../apis/data-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FleetService } from '../../apis/fleet/fleet-service';

@Component({
  selector: 'app-fleet-management',
  imports: [FormsModule, CommonModule],
  templateUrl: './fleet-management.html',
  styleUrl: './fleet-management.scss',
})
export class FleetManagement implements OnInit {
 aircraftDetails = signal<any>(null);
  maintenanceRequired: string = ''; //yes or no radio button variable
  showToast: boolean = false;
  issueArea: string = '';
  severityLevel: string = '';
  remarks: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fleetService : FleetService
  ) {}

  ngOnInit(): void {
  const aircraftId = this.route.snapshot.paramMap.get('aircraftId');

 
    if (aircraftId) {
      this.fleetService.getAircraftById(aircraftId).subscribe({
        next: (data) => {
          // Use .set() to update the value
          this.aircraftDetails.set(data); 
        }
      });
    }
  }
  

  onSubmit() {
    const details= this.aircraftDetails();

    if (details && this.maintenanceRequired === 'yes') {
      this.fleetService.updateAircraftStatus(details.aircraftId, 'UNDER_MAINTENANCE');
      const fleetData = {
        aircraftId: details.aircraftId,
        issueArea: this.issueArea,
        severityLevel: this.severityLevel,
        conditionalRemarks: this.remarks,
      };

      this.fleetService.sendToMaintenance(fleetData).subscribe({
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
