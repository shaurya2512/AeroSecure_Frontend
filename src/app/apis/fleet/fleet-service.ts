import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { DataService } from '../data-service';
import { AircraftService } from '../aircraft/aircraft-service';

@Injectable({
  providedIn: 'root',
})
export class FleetService {
  
/* Fleet Management Service */

constructor(private http: HttpClient, private aircraftService : AircraftService) {}




private fleetUrl = 'http://localhost:9090/admin/fleet/sendToMaintenance';

  // Method for Fleet
  sendToMaintenance(fleetData: any): Observable<any> {
    return this.http.post(this.fleetUrl, fleetData);
  }








  getAircraftById(id: string): Observable<any> {
  // Instead of looking in a local array, call the API via the AircraftService
  // This ensures that even if you refresh the page, the data is fetched from SQL
  return this.aircraftService.getAllAircrafts().pipe(
    map(aircrafts => aircrafts.find(a => a.aircraftId === id))
  );
}
  updateAircraftStatus(id: string, newStatus: string) {
    const aircraft = this.aircraftService.registeredAircrafts.find((a) => a.aircraftId === id);

    if (aircraft) {
      aircraft.status = newStatus;
    }
  }
  
}
