import { Component, inject, OnInit } from '@angular/core';
import { User } from '../Interfaces/user';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-nav-bar',
  standalone: false,
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent implements OnInit{

  private router = inject(Router);

  User:User={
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

  ngOnInit(): void {
    let UserAux = sessionStorage.getItem("User");
    this.User = UserAux ? JSON.parse(UserAux) : "";
  }

  LogOut(){
    Swal.fire({
      title:"Advertencia",
      text:"¿Seguro que quieres cerrar sesión?",
      icon:"question",
      showCancelButton:true,
      cancelButtonColor:"#d33",
      cancelButtonText:"No",
      confirmButtonText:"Si, Cerrar Sesión",
      confirmButtonColor:"#198754"
    }).then((result)=>{
      if(result.isConfirmed){
        sessionStorage.clear();
        localStorage.clear();
        this.router.navigate(["/Login/LogIn"]);
      }
    });
  }

  GoToHome(){
    // this.User.SelectedWarehouse = 
  }

}
