import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LargestRequirementNumberByDayResponse, NumberOfBoxesResponse, RequirementPickingListResponse, RequirementResponse, RequirementsByCustomerResponse } from '../../shared/Interfaces/general-response.js';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { GeneralResponse } from '../../shared/Interfaces/general-response';
import { Requirement } from '../Interfaces/requirement.js';
import { Inventory } from '../../Inventory/Interfaces/inventory.js';

@Injectable({
  providedIn: 'root'
})
export class RequirementService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/Requirement/';

  constructor() { }

  CreateNewRequirements(NewRequirement:Requirement[],PickInventory:Inventory[],InventoryToUpdate:[{ID:String,Qty:Number}],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewRequirements`,{NewRequirement:NewRequirement,NewPickInventory:PickInventory,InventoryToUpdate:InventoryToUpdate,ReqSize:NewRequirement.length,PickSize:PickInventory.length,InvSize:InventoryToUpdate.length},{headers:httpHeaders})
  }
  
  GetRequirementsByCustomer(Match:any,Token:String):Observable<RequirementsByCustomerResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<RequirementsByCustomerResponse>(`${this.URL}GetRequirementsByCustomer`,{Match:Match},{headers:httpHeaders});
  }

  GetRequirementDetails(Filter:any,Token:String):Observable<RequirementResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<RequirementResponse>(`${this.URL}GetRequirementDetails`,{Filter:Filter},{headers:httpHeaders})
  }

  UpdateRequirementStatus(RequirementFolio:String,NewStatus:String,Location:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateRequirementStatus`,{RequirementFolio:RequirementFolio,NewStatus:NewStatus,Location:Location},{headers:httpHeaders});
  }

  UndoRequirements(RequirementFolio:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UndoRequirements`,{RequirementFolio:RequirementFolio},{headers:httpHeaders});
  }

  GetLargestRequirementNumberByDay(Customer:String,Date:String,Token:String):Observable<LargestRequirementNumberByDayResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<LargestRequirementNumberByDayResponse>(`${this.URL}GetLargestRequirementNumberByDay`,{Customer:Customer,Date:Date},{headers:httpHeaders});
  }

  GetCustomerRequirementsBetweenTwoDates(Customer:String,StartDate:String,EndDate:String,Token:String):Observable<NumberOfBoxesResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<NumberOfBoxesResponse>(`${this.URL}GetCustomerRequirementsBetweenTwoDates`,{Customer,StartDate,EndDate},{headers:httpHeaders});
  }
}
