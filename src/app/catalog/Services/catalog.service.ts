import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CatalogCodeResponse, CatalogResponse, EmptyEquipmentCatalogResponse, GeneralResponse, LocationsResponse, MaterialsOrProductsCatalogResponse, PackingMaterialsCatalogResponse } from '../../shared/Interfaces/general-response.js';
import { Catalog, CatalogItems, EmptyEquipment, Locations, PackingMaterial } from '../Interfaces/catalog.js';
import { Customer } from '../../customer/Interfaces/customer';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/Catalog/';

  constructor() { }

  CreateNewItems(NewItems:CatalogItems[],Warehouse:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewItems`,{Size:NewItems.length,NewItems:NewItems,Warehouse:Warehouse},{headers:httpHeaders});
  }

  CreateOneNewItem(NewItem:CatalogItems,Warehouse:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateOneNewItem`,{NewItem:NewItem,Warehouse:Warehouse},{headers:httpHeaders});
  }

  CreateNewCatalogPackingMaterials(NewCatalog:PackingMaterial[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewCatalogPackingMaterials`,{NewCatalog:NewCatalog,Size:NewCatalog.length},{headers:httpHeaders});
  }

  CreateNewEmptyEquipments(NewItems:EmptyEquipment[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewEmptyEquipments`,{NewItems:NewItems,Size:NewItems.length},{headers:httpHeaders});
  }

  GetUniqueCode(Token:String):Observable<CatalogCodeResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<CatalogCodeResponse>(`${this.URL}GetUniqueCode`,{headers:httpHeaders});
  }

  GetAllPackingMaterialsCatalogs(Token:String):Observable<PackingMaterialsCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<PackingMaterialsCatalogResponse>(`${this.URL}GetAllPackingMaterialsCatlogs`,{headers:httpHeaders});
  }

  GetAllEmptyEquipmentCatalogs(Token:String):Observable<EmptyEquipmentCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<EmptyEquipmentCatalogResponse>(`${this.URL}GetAllEmptyEquipmentCatalogs`,{headers:httpHeaders});
  }

  GetPackingMaterialsCatalogByCustomer(Customer:String,Token:String):Observable<PackingMaterialsCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<PackingMaterialsCatalogResponse>(`${this.URL}GetPackingMaterialsCatalogByCustomer`,{Customer:Customer},{headers:httpHeaders});
  }

  GetEmptyEquipmentCatalogByCustomer(Customer:String,Token:String):Observable<EmptyEquipmentCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<EmptyEquipmentCatalogResponse>(`${this.URL}GetEmptyEquipmentCatalogByCustomer`,{Customer:Customer},{headers:httpHeaders});
  }

  GetMaterialsOrProductsCatalogByCustomer(Filter:any,Token:String):Observable<MaterialsOrProductsCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<MaterialsOrProductsCatalogResponse>(`${this.URL}GetMaterialsOrProductsCatalogByCustomer`,{Filter:Filter},{headers:httpHeaders});
  }

  GetSimplifiedCustomerCatalog(Filter:any,Token:String):Observable<MaterialsOrProductsCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<MaterialsOrProductsCatalogResponse>(`${this.URL}GetSimplifiedCustomerCatalog`,{Filter:Filter},{headers:httpHeaders});
  }

  CreateNewLocations(NewLocations:Locations[],Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewLocations`,{NewLocations:NewLocations,Size:NewLocations.length},{headers:httpHeaders});
  }

  GetLocationsByCustomerAndWarehouse(Customer:String,Warehouse:String,Token:String):Observable<LocationsResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<LocationsResponse>(`${this.URL}GetLocationsByCustomerAndWarehouse`,{Customer:Customer,Warehouse:Warehouse},{headers:httpHeaders})
  }

  UpdateOneLocation(OldLocation:Locations,NewLocation:Locations,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateOneLocation`,{OldLocation:OldLocation,NewLocation:NewLocation},{headers:httpHeaders})
  }

  GetMaterialsOrProductsCatalogBySKU(Customer:String,SKU:Number,Token:String):Observable<MaterialsOrProductsCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<MaterialsOrProductsCatalogResponse>(`${this.URL}GetMaterialsOrProductsBySKU`,{Customer:Customer,SKU:SKU},{headers:httpHeaders});
  }

  GetMaterialsOrProductsCatalogByEAN(Customer:String,EAN:String,Token:String):Observable<MaterialsOrProductsCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<MaterialsOrProductsCatalogResponse>(`${this.URL}GetMaterialsOrProductsByEAN`,{Customer:Customer,EAN:EAN},{headers:httpHeaders});
  }

  GetMaterialsOrProductsCatalogByPartNumber(Customer:String,PartNumber:String,Token:String):Observable<MaterialsOrProductsCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<MaterialsOrProductsCatalogResponse>(`${this.URL}GetMaterialsOrProductsByPartNumber`,{Customer:Customer,PartNumber:PartNumber},{headers:httpHeaders});
  }

  GetMaterialsOrProductsCatalogByCode(Customer:String,Code:Number,Token:String):Observable<MaterialsOrProductsCatalogResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<MaterialsOrProductsCatalogResponse>(`${this.URL}GetMaterialsOrProductsByCode`,{Customer:Customer,Code:Code},{headers:httpHeaders});
  }

  UpdateOneMaterialsOrProductsCatalogItem(UpdatedItem:CatalogItems,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateOneMaterialsOrProductsCatalogItem`,{UpdatedItem:UpdatedItem},{headers:httpHeaders});
  }

  UpdateOnePackingMaterialCatalogItem(UpdatedItem:PackingMaterial,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateOnePackingMaterialCatalogItem`,{UpdatedItem:UpdatedItem},{headers:httpHeaders});
  }

  UpdateOneEmptyEquipmentCatalogItem(UpdatedItem:EmptyEquipment,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateOneEmptyEquipmentCatalogItem`,{UpdatedItem:UpdatedItem},{headers:httpHeaders});
  }
}
