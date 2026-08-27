import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Login, LoginResponse } from '../Interfaces/login';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private http = inject(HttpClient);

  private URL:String = 'http://localhost:3000/User/';

  constructor() { }

  LoginUser(UserLogin:Login):Observable<LoginResponse>{
    return this.http.post<LoginResponse>(`${this.URL}Login`,{Employee_ID:UserLogin.Employee_ID,Password:UserLogin.Password})
  }
}
