import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Warehouse } from '../Interfaces/warehouse';
import { Observable } from 'rxjs';
import { GeneralResponse, OneWarehouseResponse, WarehouseResponse } from '../../shared/Interfaces/general-response';

@Injectable({
  providedIn: 'root'
})
export class WarehouseService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/Warehouse/';

  constructor() { }

  CreateNewWarehouse(NewWarehouse:Warehouse,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewWarehouse`,{NewWarehouse:NewWarehouse},{headers:httpHeaders});
  }

  GetActiveWarehouses(Token:String):Observable<WarehouseResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<WarehouseResponse>(`${this.URL}GetActiveWarehouses`,{},{headers:httpHeaders});
  }

  GetAllWarehouses(Token:String):Observable<WarehouseResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<WarehouseResponse>(`${this.URL}GetAllWarehouses`,{},{headers:httpHeaders});
  }  

  GetOneWarehouse(WarehouseName:String,Token:String):Observable<OneWarehouseResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<OneWarehouseResponse>(`${this.URL}GetOneWarehouse`,{WarehouseName:WarehouseName},{headers:httpHeaders});
  }

  UpdateOneWarehouse(UpdatedWarehouse:Warehouse, Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateOneWarehouse`,{UpdatedWarehouse:UpdatedWarehouse},{headers:httpHeaders});
  }
}
