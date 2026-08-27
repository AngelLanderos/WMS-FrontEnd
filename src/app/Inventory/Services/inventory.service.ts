import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ASNForHOVOResponse, GeneralResponse, SpecialReportHOVOResponse, InventoryIDResponse, InventoryOtherDataResponse, InventoryResponse, InventoryWithRealtedInboundResponse, GeneralInventoryResponse, ConsolidatedInventoryResponse } from '../../shared/Interfaces/general-response.js';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/Inventory/';

  constructor() { }

  GetInventoryByCustomerAndOtherData(Customer:String,Warehouse:String,Filter:any,Token:String):Observable<InventoryOtherDataResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryOtherDataResponse>(`${this.URL}GetInventoryByCustomerAndOtherData`,{Customer:Customer,Warehouse:Warehouse,Filter:Filter},{headers:httpHeaders});
  }

  GetInventoryDetails(Filter:any,Sort:any,Type:Number,Token:String):Observable<InventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryResponse>(`${this.URL}GetInventoryDetails`,{Filter:Filter,Sort:Sort,Type:Type},{headers:httpHeaders});
  }

  GetInventoryByCustomer(Customer:String,Warehouse:String,Token:String):Observable<InventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryResponse>(`${this.URL}GetInventoryByCustomer`,{Warehouse:Warehouse,Customer:Customer},{headers:httpHeaders});
  }

  GetInventoryByCustomerInReceipt(Customer:String,Warehouse:String,Token:String):Observable<InventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryResponse>(`${this.URL}GetInventoryByCustomerInReceipt`,{Warehouse:Warehouse,Customer:Customer},{headers:httpHeaders});
  }

  GetInventoryByPallet(Warehouse:String,Customer:String,PalletFolio:String,Token:String):Observable<InventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryResponse>(`${this.URL}GetInvetoryByPallet`,{Warehouse:Warehouse,Customer:Customer,PalletFolio:PalletFolio},{headers:httpHeaders});
  }

  GetReservedInventoryByPallet(Filter:any,Token:String):Observable<InventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryResponse>(`${this.URL}GetReservedInventoryByPallet`,{Filter:Filter},{headers:httpHeaders});
  }

  ReserveInventory(OldInventoryID:String, ReservedInventoryID:String,QuantityForOutbound:Number, Token:String):Observable<InventoryIDResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryIDResponse>(`${this.URL}ReserveInventory`,{OldInventoryID:OldInventoryID,QuantityForOutbound:QuantityForOutbound,ReservedInventoryID:ReservedInventoryID},{headers:httpHeaders});
  }

  GetInventoryWithRealtedInbound(Filter:any,Token:String):Observable<InventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryResponse>(`${this.URL}GetInventoryWithRealtedInbound`,{Filter:Filter},{headers:httpHeaders});
  }

  GetInventoryForHOVO(Token:String):Observable<SpecialReportHOVOResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<SpecialReportHOVOResponse>(`${this.URL}GetInventoryForHOVO`,{headers:httpHeaders});
  }

  GetReservedInventoryForHOVO(Token:String):Observable<SpecialReportHOVOResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<SpecialReportHOVOResponse>(`${this.URL}GetReservedInventoryForHOVO`,{headers:httpHeaders});
  }

  SetInboundDate(Customer:String,Token:String):Observable<GeneralResponse>{
    console.log({Customer});
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}SetInboundDate`,{Customer:Customer},{headers:httpHeaders});
  }

  CreateGeneralInventory(Customer:String,Token:String):Observable<GeneralInventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralInventoryResponse>(`${this.URL}CreateGeneralInventory`,{Customer:Customer},{headers:httpHeaders})
  }

  GetConsolidatedInventory(Customer:String,Token:String):Observable<ConsolidatedInventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<ConsolidatedInventoryResponse>(`${this.URL}GetConsolidatedInventory`,{Customer:Customer},{headers:httpHeaders})
  }

  GetInventoryById(ID:[{id:String,ItemStock:number}],Token:String):Observable<InventoryResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InventoryResponse>(`${this.URL}GetInventoryById`,{Size:ID.length,ID:ID},{headers:httpHeaders})
  }
}