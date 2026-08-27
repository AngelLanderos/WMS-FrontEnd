import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GeneralResponse } from '../Interfaces/general-response.js';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/File/';

  constructor() { }

  UploadFile(MyFile:File,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    formData.append("myfile",MyFile,MyFile.name);
    return this.http.post<GeneralResponse>(`${this.URL}StoreFile`,formData,{headers:httpHeaders});
  }

  UploadShipmentPlanFile(MyFile:File,ShipmentPlanFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name += `_${ShipmentPlanFolio}_${Warehouse}_${Employee_ID}.xlsx`;
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}StoreFile`,formData,{headers:httpHeaders});
  }

  UploadRequirementFile(MyFile:File,RequirementFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    console.log({
      "Folio: ":RequirementFolio,
      "Wareshouse":Warehouse,
      "Employee_ID":Employee_ID
    });
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name = name.replace(/\-+/, '')
    let extencion = MyFile.name.split(/\./)[1];
    name +=`_${RequirementFolio}_${Warehouse}_${Employee_ID}.${extencion}`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}StoreFile`,formData,{headers:httpHeaders});
  }

  UploadASNFile(MyFile:File,ASNFolio:String,Warehouse:String,Employee_ID:Number,Date:String,Container:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    let extencion = MyFile.name.split(/\./)[1];
    name +=`_${ASNFolio}_${Warehouse}_${Employee_ID}_${Date}_${Container}.${extencion}`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}StoreFile`,formData,{headers:httpHeaders});
  }

  UploadPDFFile(MyFile:File,ASNFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name +=`_${ASNFolio}_${Warehouse}_${Employee_ID}.pdf`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}StoreFile`,formData,{headers:httpHeaders});
  }

  TransformPDFtoJSON(MyFile:File,ASNFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name = name.replace(/\-+/, '');
    name +=`_${ASNFolio}_${Warehouse}_${Employee_ID}.pdf`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}TransformPDFtoJSON`,{FileName:name},{headers:httpHeaders});
  }

  CreateShipmentPlanFile(MyFile:File,ShipmentPlanFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name += `_${ShipmentPlanFolio}_${Warehouse}_${Employee_ID}.xlsx`;
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}CreateShipmentPlanUPM`,formData,{headers:httpHeaders});
  }

  CreateNewMaterialOrProductItemsUsingAFile(MyFile:File,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    formData.append("myfile",MyFile,MyFile.name);
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewMaterialOrProductItemsUsingAFile`,formData,{headers:httpHeaders});
  }

  CreateNewLocationsItemsUsingAFile(MyFile:File,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    formData.append("myfile",MyFile,MyFile.name);
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewLocationsItemsUsingAFile`,formData,{headers:httpHeaders})
  }

  CreateRequirementKRONOZ(MyFile:File,RequirementFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name +=`_${RequirementFolio}_${Warehouse}_${Employee_ID}.xlsx`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}CreateRequirementKRONOZ`,formData,{headers:httpHeaders})
  }

  CreateRequirementAHLSTROM(MyFile:File,ASNFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name = name.replace(/\-+/, '');
    name +=`_${ASNFolio}_${Warehouse}_${Employee_ID}.pdf`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}CreateRequirementAHLSTROM`,{FileName:name},{headers:httpHeaders});
  }

  CreateRouteForRABBIT(MyFile:File,RequirementFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name +=`_${RequirementFolio}_${Warehouse}_${Employee_ID}.xlsx`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}CreateRouteForRABBIT`,formData,{headers:httpHeaders})
  }

  UploadInitialInventoryFile(MyFile:File,Warehouse:String,Customer:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name +=`_${Warehouse}_${Customer}.xlsx`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}StoreFile`,formData,{headers:httpHeaders});
  }

  SetInitialInventory(MyFile:File,Warehouse:String,Customer:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    name +=`_${Warehouse}_${Customer}.xlsx`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}SetInitialInventory`,formData,{headers:httpHeaders})
  }

  CreateASNFile(MyFile:File,ASNFolio:String,Warehouse:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    let extencion = MyFile.name.split(/\./)[1];
    name +=`_${ASNFolio}_${Warehouse}_${Employee_ID}.${extencion}`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewASNFromWarehouseUsingFile`,formData,{headers:httpHeaders});
  }

  CreateNewASNHOVO(MyFile:File,ASNFolio:String,Warehouse:String,Employee_ID:Number,Date:String,Container:String,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    const formData = new FormData();
    let name = MyFile.name.split(/\./)[0];
    let extencion = MyFile.name.split(/\./)[1];
    name +=`_${ASNFolio}_${Warehouse}_${Employee_ID}_${Date}_${Container}.${extencion}`;
    console.log(name);
    formData.append("myfile",MyFile,name);
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewASNHOVO`,formData,{headers:httpHeaders});
  }
}
