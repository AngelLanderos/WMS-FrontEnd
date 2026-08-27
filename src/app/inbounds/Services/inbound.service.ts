import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Inbound, PackagingMaterialsInbound } from '../Interfaces/inbound.js';
import { filter, Observable } from 'rxjs';
import { GeneralResponse, InboundsContainerResponse, InboundsOtherDataResponse, InboundsResponse, PackagingMaterialsInboundsResponse } from '../../shared/Interfaces/general-response.js';

@Injectable({
  providedIn: 'root'
})
export class InboundService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/Inbound/';

  constructor() { }

  //Inbounds
  CreateNewInbounds(NewInbounds:Inbound[],InventoryFilter:[{}],CustomerType:String,Token:String){
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post(`${this.URL}CreateNewInbounds`,{NewInbounds:NewInbounds, Size:NewInbounds.length,InventoryFilter:InventoryFilter,CustomerType:CustomerType},{headers:httpHeaders})
  }

  GetInboundsByCustomerAndOtherData(Customer:String,Warehouse:String,Filter:any,Token:String):Observable<InboundsOtherDataResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InboundsOtherDataResponse>(`${this.URL}GetInboundsByCustomerAndOtherData`,{Customer:Customer,Warehouse:Warehouse,Filter:Filter},{headers:httpHeaders})
  }

  GetInboundsByCustomerAndContainer(Customer:String,Warehouse:String,Token:String):Observable<InboundsContainerResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InboundsContainerResponse>(`${this.URL}GetInboundsByCustomerAndContainer`,{Customer:Customer,Warehouse:Warehouse},{headers:httpHeaders});
  }

  GetInboundsDetails(Filter:any,Token:String):Observable<InboundsResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InboundsResponse>(`${this.URL}GetInboundsDetails`,{Filter:Filter},{headers:httpHeaders});
  }

  GetInboundsRecordsForASpecificTimePeriod(StartDate:String,EndDate:String,Warehouse:String,Customer:String,Token:String):Observable<InboundsResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InboundsResponse>(`${this.URL}GetInboundsRecordsForASpecificTimePeriod`,{StartDate:StartDate,EndDate:EndDate,Warehouse:Warehouse,Customer:Customer},{headers:httpHeaders});
  }
  //Inbounds

  //Packaging Materials
  CreateNewPackingMaterialsInbounds(NewPackingMaterialsInvounds:PackagingMaterialsInbound[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewPackingMaterialsInbounds`,{Size:NewPackingMaterialsInvounds.length,NewPackingMaterialsInbounds:NewPackingMaterialsInvounds},{headers:httpHeaders});
  }

  GetPackingMaterialInboundsByCustomerAndOtherData(Customer:String,Warehouse:String,Filter:any,Token:String):Observable<InboundsOtherDataResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InboundsOtherDataResponse>(`${this.URL}GetPackingMaterialInboundsByCustomerAndOtherData`,{Customer:Customer,Warehouse:Warehouse,Filter:Filter},{headers:httpHeaders});
  }

  GetPackinMaterialInboundsDetails(Filter:any,Token:String):Observable<PackagingMaterialsInboundsResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<PackagingMaterialsInboundsResponse>(`${this.URL}GetPackinMaterialInboundsDetails`,{Filter:Filter},{headers:httpHeaders});
  }
  //Packaging Materials

  //Empty Equipment

  //Empty Equipment
}
