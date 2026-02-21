import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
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
  showToast = signal(false);
  issueArea: string = '';
  severityLevel: string = '';
  remarks: string = '';

  selectedStatus: string = ''; //if status is changed manually then capture it in this variable
  
  toastMessage = signal<string>('');


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fleetService: FleetService,
  ) {}


  ngOnInit(): void {
    const aircraftId = this.route.snapshot.paramMap.get('aircraftId');

    if (aircraftId) {
      this.fleetService.getAircraftById(aircraftId).subscribe({
        next: (data) => {
          // Use .set() to update the value
          this.aircraftDetails.set(data);

          this.selectedStatus = data.status;
        },
      });
    }
  }

 


  onSubmit() {
  const details = this.aircraftDetails();
  if (!details) return;

  // Debug: Check exactly what we are sending to the server
  console.log('Updating Aircraft:', details.aircraftId, 'to Status:', this.selectedStatus);

  // 1. Update the Status (This covers ACTIVE, RETIRED, and UNDER_MAINTENANCE)
  this.fleetService.updateAircraftStatus(details.aircraftId, this.selectedStatus).subscribe({
    next: (response) => {
      console.log('Server confirmed status change:', response);

      // 2. NOW check if we need to post to the Maintenance table
      if (this.maintenanceRequired === 'yes') {
        const fleetData = {
          aircraftId: details.aircraftId,
          issueArea: this.issueArea,
          severityLevel: this.severityLevel,
          conditionalRemarks: this.remarks,
        };

        this.fleetService.sendToMaintenance(fleetData).subscribe({
          next: () => this.handleSuccessNavigation("Aircraft sent to maintenance!"),
          error: (err) => console.error('Maintenance record failed', err)
        });
      } else {
        // 3. If "No" maintenance was selected (e.g., Retirement or just simple update)
        this.handleSuccessNavigation("Aircraft details updated successfully!");
      }
    },
    error: (err) => {
      console.error('Database Update Failed:', err);
      alert("Error: Could not update the status. Please check if the backend is running.");
    }
  });
}

// method to handle toast messages
handleSuccessNavigation(message: string) {
  // If you want to show different messages in the toast
  console.log(message);
  this.toastMessage.set(message); 
  this.showToast.set(true);
  
  setTimeout(() => {
    
    this.showToast.set(false);
    this.router.navigate(['/air-reg']);
  }, 2000);
}

  //If we select maintenance required = NO then this happens to the status :

  onNoSelected() {
    if (this.selectedStatus === 'UNDER_MAINTENANCE') {
      // If they were in maintenance but now say "No maintenance needed", 
      // default them back to ACTIVE.
      this.selectedStatus = 'ACTIVE';
    }
    // If it was already 'RETIRED' or 'ACTIVE', we don't change anything.
    // The user can still manually change the dropdown to RETIRED if they want.
  }

  
}
