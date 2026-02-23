import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { InventoryData } from '../Components/spare-inventory-component/inventoryData.model';
import { PageResponse } from '../Components/spare-inventory-component/inventoryPage.model';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private postInventoryDataUrl = 'http://localhost:9090/api/inventory';
  private getInventoryDataUrl = 'http://localhost:9090/api/inventory/inventoryRead';
  private getRequiredPartsUrl = 'http://localhost:9090/api/inventory/getrequiredParts';

  constructor(private http: HttpClient) {}

  assignNewInventory(taskData: any): Observable<any> {
    return this.http.post(this.postInventoryDataUrl, taskData);
  }

  getInventoryData(page: number, size: number): Observable<PageResponse<InventoryData>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<InventoryData>>(this.getInventoryDataUrl, { params });
  }

  getInventoryRequiredParts(): Observable<any[]> {
    return this.http.get<any[]>(this.getRequiredPartsUrl);
  }

  processRequiredParts(data: any): Observable<any> {
    return this.http.post(`${this.postInventoryDataUrl}/process-required-parts`, data, {
      responseType: 'text',
    });
  }
}
