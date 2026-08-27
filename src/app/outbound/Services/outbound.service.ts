import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Outbound } from '../Interfaces/outbound.js';
import { Observable } from 'rxjs';
import { GeneralResponse, OutboundsContainerResponse, OutboundsOtherDataResponse, OutboundsResponse } from '../../shared/Interfaces/general-response.js';

@Injectable({
  providedIn: 'root'
})
export class OutboundService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/Outbound/';

  constructor() { }

  CreateNewOutbounds(NewOutbounds:Outbound[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewOutbounds`,{NewOutbounds:NewOutbounds,Size:NewOutbounds.length},{headers:httpHeaders});
  }

  GetOutboundsByCustomerAndOtherData(Customer:String,Warehouse:String,Filter:any,Token:String):Observable<OutboundsOtherDataResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<OutboundsOtherDataResponse>(`${this.URL}GetOutboundsByCustomerAndOtherData`,{Customer:Customer,Warehouse:Warehouse,Filter:Filter},{headers:httpHeaders})
  }

  GetOutboundsByCustomerAndContainer(Customer:String,Warehouse:String,Token:String):Observable<OutboundsContainerResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<OutboundsContainerResponse>(`${this.URL}GetOutboundsByCustomerAndContainer`,{Customer:Customer,Warehouse:Warehouse},{headers:httpHeaders});
  }

  GetOutboundsDetails(Filter:any,Token:String):Observable<OutboundsResponse>{
      const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
      return this.http.post<OutboundsResponse>(`${this.URL}GetOutboundsDetails`,{Filter:Filter},{headers:httpHeaders});
    }

  CreateNewPseudoOutbounds(NewOutbounds:Outbound[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewPseudoOutbounds`,{NewOutbounds:NewOutbounds,Size:NewOutbounds.length},{headers:httpHeaders});
  }

  GetOutboundsRecordsForASpecificTimePeriod(StartDate:String,EndDate:String,Warehouse:String,Customer:String,Token:String):Observable<OutboundsResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<OutboundsResponse>(`${this.URL}GetOutboundsRecordsForASpecificTimePeriod`,{StartDate:StartDate,EndDate:EndDate,Warehouse:Warehouse,Customer:Customer},{headers:httpHeaders});
  }
}
