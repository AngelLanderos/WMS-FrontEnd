import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GeneralResponse, PartNumbersOfShipmentPlanByDayResponse, ShipmentPlanByDayUPMResponse, ShipmentPlanByFolioResponse, ShipmentPlanDetailResponse } from '../../shared/Interfaces/general-response';
import { ShipmentPlan, ShipmentPlanInvoiceInfo, ShipmentPlanInvoiceUpdateInfo } from '../Interfaces/shipment-plan';
import { User } from '../../shared/Interfaces/user';

@Injectable({
  providedIn: 'root',
})
export class ShipmentPlanService {
  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/ShipmentPlan/';

  constructor() { }

  GetShipmentPlanByDayUPM(Token:String):Observable<ShipmentPlanByDayUPMResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<ShipmentPlanByDayUPMResponse>(`${this.URL}GetShipmentPlanByDayUPM`,{headers:httpHeaders})
  }

  GetShipmentPlanByFolio(Customer:String,Token:String):Observable<ShipmentPlanByFolioResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<ShipmentPlanByFolioResponse>(`${this.URL}GetShipmentPlanByFolio`,{Customer:Customer},{headers:httpHeaders});
  }

  GetShipmentPlanDetails(Customer:String,Token:String):Observable<ShipmentPlanDetailResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<ShipmentPlanDetailResponse>(`${this.URL}GetShipmentPlanDetail`,{Customer:Customer},{headers:httpHeaders});
  }

  GetShipmentPlanDetailsByDay(ScheduledDeliveryDate:String,Token:String):Observable<ShipmentPlanDetailResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<ShipmentPlanDetailResponse>(`${this.URL}GetShipmentPlanDetailsByDay`,{ScheduledDeliveryDate:ScheduledDeliveryDate},{headers:httpHeaders});
  }

  GetShipmentPlanDetailsByFolio(Customer:String,Folio:String,Token:String):Observable<ShipmentPlanDetailResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<ShipmentPlanDetailResponse>(`${this.URL}GetShipmentPlanDetailsByFolio`,{Customer:Customer,Folio:Folio},{headers:httpHeaders});
  }

  InvoicingShipmentPlan(QRReaderResult:ShipmentPlanInvoiceInfo[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}InvoicingShipmentPlan`,{QRReaderResult:QRReaderResult,Size:QRReaderResult.length},{headers:httpHeaders});
  }

  InvoicingUpdateShipmentPlan(NewInvoiceResult:ShipmentPlanInvoiceUpdateInfo[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}InvoicingUpdateShipmentPlan`,{NewInvoiceResult:NewInvoiceResult,Size:NewInvoiceResult.length},{headers:httpHeaders});
  }

  ReceivingShipmentPlan(BarCodeRANLabelResult:ShipmentPlanInvoiceInfo[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}ReceivingShipmentPlan`,{BarCodeRANLabelResult:BarCodeRANLabelResult,Size:BarCodeRANLabelResult.length},{headers:httpHeaders});
  }

  PackingShipmentPlan(RANToUpdate:ShipmentPlan,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}PackingShipmentPlan`,{RANToUpdate:RANToUpdate},{headers:httpHeaders});
  }

  InspectionShipmentPlan(RANToUpdate:ShipmentPlan,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}InspectionShipmentPlan`,{RANToUpdate:RANToUpdate},{headers:httpHeaders});
  }

  ClosedShipmentPlan(RANToUpdate:ShipmentPlan,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}ClosedShipmentPlan`,{RANToUpdate:RANToUpdate},{headers:httpHeaders});
  }

  ShippedShipmentPlan(RANToUpdate:ShipmentPlan,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}ShippedShipmentPlan`,{RANToUpdate:RANToUpdate},{headers:httpHeaders});
  }

  SendShipmentPlan(Customer:String,ShipmentPlanFolio:String,ScheduledDeliveryDate:Date,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}SendShipmentPlan`,{Customer:Customer,ShipmentPlanFolio:ShipmentPlanFolio,ScheduledDeliveryDate:ScheduledDeliveryDate},{headers:httpHeaders})
  }

  UpdateOneItemInShipmentPlan(DBShipmentPlanItem:ShipmentPlan,NewShipmentPlanItem:ShipmentPlan,NewScheduledDeliveryDate:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateOneItemInShipmentPlan`,{DBShipmentPlanItem:DBShipmentPlanItem,NewShipmentPlanItem:NewShipmentPlanItem,NewScheduledDeliveryDate:NewScheduledDeliveryDate},{headers:httpHeaders})
  }

  ShipmentPlanErrorNotification(User:User,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}ShipmentPlanErrorNotification`,{User:User},{headers:httpHeaders});
  }

  CreateNewShipmentPlan(NewShipmentPlan:ShipmentPlan[],InspectionFolio:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewShipmentPlan`,{NewShipmentPlan:NewShipmentPlan,ShipPlanSize:NewShipmentPlan.length,InspFolio:InspectionFolio},{headers:httpHeaders});
  }

  ShipmentPlanStatusUpdate(Customer:String,ShipmentPlanFolio:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}ShipmentPlanStatusUpdate`,{Customer:Customer,ShipmentPlanFolio:ShipmentPlanFolio},{headers:httpHeaders});
  }

  GetPartsNumbersOfShipmentPlanByDay(Customer:String,ScheduledDeliveryDate:String,Token:String):Observable<PartNumbersOfShipmentPlanByDayResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<PartNumbersOfShipmentPlanByDayResponse>(`${this.URL}GetPartsNumbersOfShipmentPlanByDay`,{Customer:Customer,ScheduledDeliveryDate:ScheduledDeliveryDate},{headers:httpHeaders});
  }

  LinkInventoryToShipmentPlan(RanesToLink:ShipmentPlanInvoiceInfo[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}LinkInventoryToShipmentPlan`,{RanesToLink:RanesToLink,Size:RanesToLink.length},{headers:httpHeaders});
  }
}
