  import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AircraftService {

  private apiUrl = 'http://localhost:9090/admin/registeraircraft';

  private fetchUrl = 'http://localhost:9090/admin/getallaircrafts';

  constructor(private http: HttpClient) {}

  public registeredAircrafts: any[] = [];


// 1. Fetch from Database
  getAllAircrafts(): Observable<any[]> {
    return this.http.get<any[]>(this.fetchUrl);
  }


  //2. Register new aircraft

   addAircraft(data: any): Observable<any> {
    
     //  Send to Spring Boot for SQL storage
     return this.http.post(this.apiUrl, data, { responseType: 'text' });
   }
 

  resetFormValues(formValues: FormGroup) {
    return formValues.reset();
  }


 // new added 
  getAircraftForDropdown() {
  // Using the path you defined in the controller: /admin/dropdown-list
  return this.http.get<any[]>('http://localhost:9091/admin/dropdown-list');
    }


}
