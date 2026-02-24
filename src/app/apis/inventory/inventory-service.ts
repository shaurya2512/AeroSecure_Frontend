import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { InventoryData } from '../../Components/spare-inventory-component/inventoryData.model';
import { PageResponse } from '../../Components/spare-inventory-component/inventoryPage.model';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private baseUrl = 'http://localhost:9090/api/inventory';

  constructor(private http: HttpClient) {}

  assignNewInventory(taskData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/inventoryCreate`, taskData);
  }

  getInventoryData(page: number, size: number): Observable<PageResponse<InventoryData>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<InventoryData>>(`${this.baseUrl}/inventoryRead`, {
      params,
    });
  }

  getInventoryRequiredParts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/getrequiredParts`);
  }

  processRequiredParts(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/process-required-parts`, data, {
      responseType: 'text',
    });
  }
}
