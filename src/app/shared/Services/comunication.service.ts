import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ComunicationService {

  CatalogType:Number = 0;
  Employee_ID:Number = 0;

  constructor() { }

  SetCatalogType(CatalogType:Number){
    this.CatalogType = CatalogType;
  }

  SetEmployee_ID(Employee_ID:Number){
    this.Employee_ID = Employee_ID;
  }

  GetCatalogType():Number{
    return this.CatalogType;
  }

  GetEmployee_ID():Number{
    return this.Employee_ID;
  }
}
