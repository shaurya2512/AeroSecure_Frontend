import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-fleet-management',
  imports: [],
  templateUrl: './fleet-management.html',
  styleUrl: './fleet-management.scss',
})
export class FleetManagement implements OnInit {
  aircraftDetails: any = {
    aircraftId: '',
    aircraftModel: '',
    manufacturer: '',
    aircraftType: '',
    currentLocation: '',
    status: '',
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.aircraftDetails.aircraftId = this.route.snapshot.params['aircraftId'];
    this.aircraftDetails.aircraftModel = this.route.snapshot.params['aircraftModel'];
    this.aircraftDetails.manufacturer = this.route.snapshot.params['manufacturer'];
    this.aircraftDetails.aircraftType = this.route.snapshot.params['aircraftType'];
    this.aircraftDetails.currentLocation = this.route.snapshot.params['currentLocation'];

    this.aircraftDetails.status = this.route.snapshot.params['status'];
  }
}
