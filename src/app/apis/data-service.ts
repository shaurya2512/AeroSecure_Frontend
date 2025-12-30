import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  update() {
    return 'TeamAeroSecure';
  }

  /* Aircraft Registration Service */

  private registeredAircrafts: any[] = [
    {
      aircraftId: 'AI101',
      aircraftModel: 'A320',
      manufacturer: 'Airbus',
      aircraftType: 'Passenger',
      currentLocation: 'Delhi',
      status: 'UNDER_MAINTENANCE',
      registrationDate: '2025-12-25',
    },
    {
      aircraftId: 'BI102',
      aircraftModel: 'B420',
      manufacturer: 'Boeing',
      aircraftType: 'Cargo',
      currentLocation: 'Pune',
      status: 'ACTIVE',
      registrationDate: '2025-12-26',
    },
    {
      aircraftId: 'AA102',
      aircraftModel: 'A420',
      manufacturer: 'ATR',
      aircraftType: 'Private/Business Jet',
      currentLocation: 'Mumbai',
      status: 'RETIRED',
      registrationDate: '2025-12-27',
    },
  ];

  addAircraft(data: any) {
    this.registeredAircrafts.push(data);
  }

  getAircrafts() {
    return this.registeredAircrafts;
  }

  resetFormValues(formValues: FormGroup) {
    return formValues.reset();
  }

  /* Fleet Management Service */

  getAircraftById(id: string) {
    return this.registeredAircrafts.find((aircraft) => aircraft.aircraftId === id);
  }

  updateAircraftStatus(id: string, newStatus: string) {
    const aircraft = this.registeredAircrafts.find((a) => a.aircraftId === id);

    if (aircraft) {
      aircraft.status = newStatus;
    }
  }
}
