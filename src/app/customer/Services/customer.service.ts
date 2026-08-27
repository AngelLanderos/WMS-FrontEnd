import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Customer } from '../Interfaces/customer';
import { Observable } from 'rxjs';
import { CustomerResponse, GeneralResponse, OneCustomerResponse } from '../../shared/Interfaces/general-response';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/Customer/';

  constructor() { }

  CreateNewCustomer(NewCustomer:Customer,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewCustomer`,{NewCustomer:NewCustomer},{headers:httpHeaders});
  }

  GetAllCustomers(Token:String):Observable<CustomerResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<CustomerResponse>(`${this.URL}GetAllCustomers`,{headers:httpHeaders});
  }

  GetWarehouseCustomers(Warehouse:String, Token:String):Observable<CustomerResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<CustomerResponse>(`${this.URL}GetWarehouseCustomers`,{Warehouse:Warehouse},{headers:httpHeaders});
  }

  GetOneCustomer(CustomerID:String,Token:String):Observable<OneCustomerResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<OneCustomerResponse>(`${this.URL}GetOnecustomer`,{CustomerID:CustomerID},{headers:httpHeaders});
  }

  UpdateCustomer(NewCustomer:Customer,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateCustomer`,{NewCustomer:NewCustomer},{headers:httpHeaders});
  }
}
