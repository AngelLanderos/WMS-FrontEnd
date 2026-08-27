import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Inventory } from '../../Inventory/Interfaces/inventory';
import { Observable } from 'rxjs';
import { GeneralResponse } from '../../shared/Interfaces/general-response';

@Injectable({
  providedIn: 'root',
})
export class PutAwayService {
  
  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/PutAway/';

  constructor(){}

  PutAwayAllInventoryInReceiptToBulk(PutAwayInventory:Inventory[],Employee_ID:Number,PutAwayFolio:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}PutAwayAllInventoryInReceiptToBulk`,{PutAwayInventory:PutAwayInventory,Size:PutAwayInventory.length,Employee_ID:Employee_ID,PutAwayFolio:PutAwayFolio},{headers:httpHeaders});
  }

  PutAwayAllInventoryItemToLocation(InventoryID:String,NewLocation:String,Employee_ID:Number,PutAwayFolio:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}PutAwayAllInventoryItemToLocation`,{InventoryID:InventoryID,NewLocation:NewLocation,Employee_ID:Employee_ID,PutAwayFolio:PutAwayFolio},{headers:httpHeaders});
  }

  PutAwayPartialInventoryItemToLocation(NewInventory:Inventory,OldInventoryID:String,Employee_ID:Number,PutAwayFolio:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}PutAwayPartialInventoryItemToLocation`,{NewInventory:NewInventory,OldInventoryID:OldInventoryID,Employee_ID:Employee_ID,PutAwayFolio:PutAwayFolio},{headers:httpHeaders});
  }
}
