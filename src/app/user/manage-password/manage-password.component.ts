import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { User } from '../../shared/Interfaces/user.js';
import { UserService } from '../Services/user.service.js';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-password',
  standalone: false,
  templateUrl: './manage-password.component.html',
  styleUrl: './manage-password.component.css'
})
export class ManagePasswordComponent implements OnInit{

  private UsersService = inject(UserService);
  private router = inject(Router);

  UpdatePasswordForm = new FormGroup({
    Password: new FormControl('',[Validators.required,Validators.pattern(new RegExp(/^(?=.*[A-Z])(?=(.*\d){2})[A-Za-z0-9]{10,}$/))]),
    ConfirmPassword: new FormControl('',Validators.required)
  });

  type:String = 'password';
  icon:string = 'bi bi-eye-slash-fill';
  PasswordsMatch:Boolean = true 

  Token:String='';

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
    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : "";
  }

  PassworsIsDuplicate(){
    if(this.UpdatePasswordForm.value.Password==="" || this.UpdatePasswordForm.value.Password !== this.UpdatePasswordForm.value.ConfirmPassword){
      this.PasswordsMatch = true;
    }else{
      this.PasswordsMatch = false;
    }
  }

  ShowAndHidePassword(){
    if(this.type === 'password'){
      this.type="text";
      this.icon='bi bi-eye-fill';
    }else{
      this.type="password";
      this.icon='bi bi-eye-slash-fill';
    }
  }

   OnSubmit(){
    if(!this.PasswordsMatch){
      this.UsersService.UpdateUserPassword(String(this.UpdatePasswordForm.value.Password),this.User.Employee_ID,this.Token).subscribe({
        next:(resp)=>{
          Swal.fire("Notificación","La contraseña se actualizo de manera correcta, ingrese con sus nuevas credenciales","success");
          sessionStorage.clear();
          this.router.navigate(['Login/LogIn']);
        },error:(err)=>{
          Swal.fire("Error","No fue posible actualizar la contraseña","error");
          sessionStorage.clear();
          this.router.navigate(['Login/LogIn']);
        }
      });
    }else{
      Swal.fire("Error","Las contraseñas no coinciden","error");
    }
   }

}
