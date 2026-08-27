import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GeneralResponse, OneUserResponse, UsersResponse } from '../../shared/Interfaces/general-response';
import { User } from '../../shared/Interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/User/';

  constructor() { }

  CreateNewUser(NewUser:User,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}CreateNewUser`,{NewUser:NewUser},{headers:httpHeaders})
  }

  ValidateIfUserAlredyExist(Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}ValidetIfUserExist`,{Employee_ID:Employee_ID},{headers:httpHeaders})
  }

  GetPotencialBosses(Role:Number,Token:String):Observable<UsersResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<UsersResponse>(`${this.URL}GetPotencialBosses`,{Role:Role},{headers:httpHeaders})
  }

  UpdateUserPassword(NewPassword:String,Employee_ID:Number,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.patch<GeneralResponse>(`${this.URL}UpdateUserPassword`,{NewPassword:NewPassword,Employee_ID:Employee_ID},{headers:httpHeaders})
  }

  ForgotMyPassword(Employee_ID:Number):Observable<GeneralResponse>{
    return this.http.post<GeneralResponse>(`${this.URL}ForgotMyPassword`,{Employee_ID:Employee_ID})
  }

  GetUsersByWarehouse(Warehouse:String,Token:String):Observable<UsersResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<UsersResponse>(`${this.URL}GetUsersByWarehouse`,{Warehouse:Warehouse},{headers:httpHeaders})
  }

  GetAllUsers(Token:String):Observable<UsersResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.get<UsersResponse>(`${this.URL}GetAllUsers`,{headers:httpHeaders})
  }

  GetOneUser(Employee_ID:Number,Token:String):Observable<OneUserResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<OneUserResponse>(`${this.URL}GetOneUser`,{Employee_ID:Employee_ID},{headers:httpHeaders});
  }

  UpdateOneUser(UpdatedUser:User,Token:String):Observable<GeneralResponse>{
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<GeneralResponse>(`${this.URL}UpdateOneUser`,{UpdatedUser:UpdatedUser},{headers:httpHeaders});
  }
}
