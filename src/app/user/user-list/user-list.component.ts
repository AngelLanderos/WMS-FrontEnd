import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../shared/Interfaces/user.js';
import { UserService } from '../Services/user.service.js';
import Swal from 'sweetalert2';
import { ComunicationService } from '../../shared/Services/comunication.service.js';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit{

  private UsersService = inject(UserService);
  private ComunicationsService = inject(ComunicationService);

  private router = inject(Router);

  Users:User[]=[];

  CurrentUser:User={
    Employee_ID: 0,
    Password: "",
    Name: "",
    LastName: "",
    SecondLastName: "",
    Position: "",
    Role: 0,
    Boss: "",
    Type: "",
    InUse: false,
    Status: "",
    Mail: "",
    Department: "",
    Area: "",
    SelectedWarehouse:""
  }
  Token:String='';

  ngOnInit(): void {
    let AuxUser = sessionStorage.getItem("User");
    this.CurrentUser = AuxUser ? JSON.parse(AuxUser):"";

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : "";

    if(this.CurrentUser.Role.valueOf()>4){
      this.GetUserByWarehouse();
    }else{
      this.GetAllUsers();
    }
    
  }

  GoBack(){
    this.router.navigate(['Home/MainPage']);
  }

  GetAllUsers(){
    this.UsersService.GetAllUsers(this.Token).subscribe({
      next:(resp)=>{
        this.Users = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los Usuarios","error");
      }
    });
  }

  GetUserByWarehouse(){
    this.UsersService.GetUsersByWarehouse(this.CurrentUser.Area,this.Token).subscribe({
      next:(resp)=>{
        this.Users = resp.data
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los Usuarios","error");
      }
    })
  }
  
  GoToUserDetail(Employee_ID:Number){
    this.ComunicationsService.SetEmployee_ID(Employee_ID);
    sessionStorage.setItem("Employee_ID",String(Employee_ID));

    this.router.navigate(["User/UserDetail"]);
  }
}
