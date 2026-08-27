import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Picking } from '../Interfaces/picking';
import { Observable } from 'rxjs';
import {
  GeneralResponse,
  PickingDetailResponse,
  PickingsByCustomerResponse,
} from '../../shared/Interfaces/general-response';

@Injectable({
  providedIn: 'root',
})
export class PickingService {
  private http = inject(HttpClient);

  private URL: String = 'http://localhost:3000/Picking/';

  constructor() {}

  CreateNewPickings(
    NewPickings: Picking[],
    ReqFolio: String,
    Token: String,
  ): Observable<GeneralResponse> {
    const httpHeaders: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${Token}`,
    });

    return this.http.post<GeneralResponse>(
      `${this.URL}CreateNewPickings`,
      {
        NewPickings: NewPickings,
        PickSize: NewPickings.length,
        ReqFolio: ReqFolio,
      },
      { headers: httpHeaders },
    );
  }

  GetPickingsByCustomer(
    Warehouse: String,
    Customer: String,
    Token: String, 
  ): Observable<PickingsByCustomerResponse> {
    const httpHeaders: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${Token}`,
    });
    return this.http.post<PickingsByCustomerResponse>(
      `${this.URL}GetPickingsByCustomer`,
      { Warehouse: Warehouse, Customer: Customer },
      { headers: httpHeaders },
    );
  }

  GetPickingDetails(
    Warehouse: String,
    Customer: String,
    PickingFolio: String,
    Token: String,
  ): Observable<PickingDetailResponse> {
    const httpHeaders: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${Token}`,
    });
    return this.http.post<PickingDetailResponse>(
      `${this.URL}GetPickingDetails`,
      { Warehouse: Warehouse, Customer: Customer, PickingFolio: PickingFolio },
      { headers: httpHeaders },
    );
  }
}
