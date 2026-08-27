import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ASNForHOVOResponse, GeneralResponse, HOVOASNUpdateResponse, ReceiptPlanByWarehouseAndCustomerResponse, ReceiptPlanResponse } from '../../shared/Interfaces/general-response';
import { User } from '../../shared/Interfaces/user';
import { Inbound, InboundASNVMI } from '../../inbounds/Interfaces/inbound';

@Injectable({
  providedIn: 'root',
})
export class ReceiptPlanService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/ASN/';
  
  constructor() { }

  GetASNByWarehouseAndCustomer(Filter:any,CustomerType:String,Token:String):Observable<ReceiptPlanByWarehouseAndCustomerResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<ReceiptPlanByWarehouseAndCustomerResponse>(`${this.URL}GetASNByWarehouseAndCustomer`,{Filter:Filter,CustomerType:CustomerType},{headers:httpHeaders})
  }

  GetASNDetailsByFolio(ASNFolio:String,Token:String):Observable<ReceiptPlanResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<ReceiptPlanResponse>(`${this.URL}GetASNDetailsByFolio`,{ASNFolio:ASNFolio},{headers:httpHeaders});
  }

  GetASNForHOVO(Token:String):Observable<ASNForHOVOResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<ASNForHOVOResponse>(`${this.URL}GetASNForHOVO`,{headers:httpHeaders});
  }

  ReportADiscrepancy(Container:String,Customer:String,User:User,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}ReportADiscrepancy`,{Container:Container,Customer:Customer,User:User},{headers:httpHeaders});
  }

  UpdateASNFromHOVO(ASNFolio:String,Container:String,NewLoad:String,Token:String):Observable<HOVOASNUpdateResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<HOVOASNUpdateResponse>(`${this.URL}UpdateASNFromHOVO`,{ASNFolio:ASNFolio,Container:Container,NewLoad:NewLoad},{headers: httpHeaders});
  }

  UpdateASNFromVMI(ASNFolio:String,ReceiptQuantity:Number,PartNumber:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateASNFromVMI`,{ASNFolio:ASNFolio,ReceiptQuantity:ReceiptQuantity,PartNumber:PartNumber},{headers:httpHeaders});
  }

  UpdateASN(InboundsToSave:Inbound[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateASN`,{InboundsToSave:InboundsToSave,Size:InboundsToSave.length},{headers:httpHeaders});
  }

  UpdateStageFromWMS(ASNName:string,Stage:number,movementDate:String,partNumbers:InboundASNVMI[]){
    return this.http.post('https://wmsvantec.com.mx:3006/landing/updateStageFromWMS',{landingID:ASNName,stage:Stage,movementDate:movementDate,partNumbers:partNumbers});
  }
}
