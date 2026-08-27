import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ZipCodeResponse } from '../Interfaces/general-response';

@Injectable({
  providedIn: 'root'
})
export class ZipCodesService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/ZipCodes/';

  constructor() { }

  FindZipCode(ZipCode:Number,Token:String):Observable<ZipCodeResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<ZipCodeResponse>(`${this.URL}FindZipCode`,{ZipCode:ZipCode},{headers:httpHeaders});
  }
}
