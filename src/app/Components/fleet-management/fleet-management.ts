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
  // aircraftDetails: any = {
  //   aircraftId: '',
  //   aircraftModel: '',
  //   manufacturer: '',
  //   aircraftType: '',
  //   currentLocation: '',
  //   status: '',
  // };

  // constructor(private route: ActivatedRoute) {}

  // ngOnInit(): void {
  //   this.aircraftDetails.aircraftId = this.route.snapshot.params['aircraftId'];
  //   this.aircraftDetails.aircraftModel = this.route.snapshot.params['aircraftModel'];
  //   this.aircraftDetails.manufacturer = this.route.snapshot.params['manufacturer'];
  //   this.aircraftDetails.aircraftType = this.route.snapshot.params['aircraftType'];
  //   this.aircraftDetails.currentLocation = this.route.snapshot.params['currentLocation'];

  //   this.aircraftDetails.status = this.route.snapshot.params['status'];
  // }

  aircraftDetails: any;
  maintenanceRequired: string = '';
  showToast: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService,
    private router: Router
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

      this.showToast = true;

      setTimeout(() => {
        this.showToast = false;

        this.router.navigate(['/air-reg']);
      }, 2000);
    } else if (this.maintenanceRequired === 'no') {
      this.router.navigate(['/air-reg']);
    }
  }
}
