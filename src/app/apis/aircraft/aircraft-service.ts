import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { PageResponse } from '../../Components/maintenanceSchedulling/maintenancePage.model';
import { RegisteredAircraftsRecord } from '../../Components/aircraft-registration/aircraft.registration.model';

@Injectable({
  providedIn: 'root',
})
export class AircraftService {
  private apiUrl = 'http://localhost:9090/api/registeraircraft';

  private fetchUrl = 'http://localhost:9090/api/getallaircrafts';

  constructor(private http: HttpClient) {}

  public registeredAircrafts: any[] = [];

  // 1. Fetch from Database with pagination

  getAllAircrafts(page : number, size:number): Observable<PageResponse<RegisteredAircraftsRecord>> {
    const params = new HttpParams().set('page', page).set('size', size);
    
    return this.http.get<PageResponse<RegisteredAircraftsRecord>>(this.fetchUrl, {params});
  }

  //2. Register new aircraft

  addAircraft(data: any): Observable<any> {
    //  Send to Spring Boot for SQL storage
    return this.http.post(this.apiUrl, data, { responseType: 'text' });
  }


  resetFormValues(formValues: FormGroup) {
    return formValues.reset();
  }
  
}
