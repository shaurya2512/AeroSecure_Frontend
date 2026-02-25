import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { AircraftService } from '../aircraft/aircraft-service';

@Injectable({
  providedIn: 'root',
})
export class FleetService {
  
  /* Fleet Management Service */

  constructor(
    private http: HttpClient,
    private aircraftService: AircraftService,
  ) {}

  private fleetUrl = 'http://localhost:9090/api/fleet/sendToMaintenance';

  // Method for Fleet
  sendToMaintenance(fleetData: any): Observable<any> {
    return this.http.post(this.fleetUrl, fleetData);
  }

  getAircraftById(id: string): Observable<any> {
    // Instead of looking in a local array, call the API via the AircraftService
    // This ensures that even if you refresh the page, the data is fetched from SQL
    return this.aircraftService
      .getAllAircrafts(0,100)
      .pipe(map((data :any) => {

        // Access 'content' because the backend returns a Page object
        const list = data.content || [];
        return list.find((a:any) => a.aircraftId == id);
      })
    );
  }

 

  updateAircraftStatus(id: string, newStatus: string): Observable<any> {
  // This matches the @PatchMapping("/api/update-status/{id}") in your controller
  const url = `http://localhost:9090/api/update-status/${id}`;
  
  // We send the status in a Map/Object format to match your @RequestBody Map in Java
  return this.http.post(url, { status: newStatus });
}
}
