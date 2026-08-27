import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Inspection } from '../Interfaces/inspection';
import { Observable } from 'rxjs';
import { GeneralResponse, InspectionsByCustomerResponse, InspectionsDetailsResponse } from '../../shared/Interfaces/general-response';
import { User } from '../../shared/Interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class InspectionService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/Inspection/';

  constructor() { }

  CreateNewInspections(NewInspections:Inspection[],PickFolio:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewInspections`,{NewInspections:NewInspections,InspSize:NewInspections.length,PickFolio:PickFolio},{headers:httpHeaders});
  }

  GetInspectionsByCustomer(Warehouse:String,Customer:String,Token:String):Observable<InspectionsByCustomerResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InspectionsByCustomerResponse>(`${this.URL}GetInspectionsByCustomer`,{Warehouse:Warehouse,Customer:Customer},{headers:httpHeaders});
  }

  GetInspectionDetails(Warehouse:String,Customer:String,InspectionFolio:String,Token:String):Observable<InspectionsDetailsResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<InspectionsDetailsResponse>(`${this.URL}GetInspectionDetails`,{Warehouse:Warehouse,Customer:Customer,InspectionFolio:InspectionFolio},{headers:httpHeaders});
  }

  InspectionErrorNotification(Customer:String, User:User, Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}InspectionErrorNotification`,{Customer:Customer,User:User},{headers:httpHeaders});
  }
}
