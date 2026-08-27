import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Login } from '../Interfaces/login';
import { LoginService } from '../Services/login.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { User } from '../../shared/Interfaces/user';
import { UserService } from '../../user/Services/user.service.js';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  LoginForm = new FormGroup({
    Employee_ID: new FormControl('',Validators.required),
    Password: new FormControl('',Validators.required)
  });

  User:Login={
    Employee_ID:0,
    Password:""
  }

  private LoginServices = inject(LoginService);
  private UsersService = inject(UserService);
  private router = inject(Router);

  type:String = 'password';
  icon:string = 'bi bi-eye-slash-fill'
  showIcon:Boolean = false;

  OnSubmit(){
    if(this.LoginForm.invalid){
      Swal.fire("Algo salio mal","Por favor revise sus credenciales",'warning');
      return;
    }
    this.User.Employee_ID=Number(this.LoginForm.value.Employee_ID);
    this.User.Password=String(this.LoginForm.value.Password);
    this.LoginServices.LoginUser(this.User).subscribe({
      next:(resp)=>{
        if(resp.message==="Invalid credentials"){
          Swal.fire("Algo salio mal","Por favor revise sus credenciales",'warning');
          this.LoginForm.reset();
          return;
        }else if(resp.Token !== undefined){
          resp.User.SelectedWarehouse="";
          sessionStorage.setItem("User",JSON.stringify(resp.User));
          sessionStorage.setItem("JWT",resp.Token.toString());
          if(resp.User.Status==="New"){
            Swal.fire('Notificación',"Por favor defina una contraseña","info");
            this.router.navigate(['User/ManagePassword'])
          }else{
            this.router.navigate(['Home/MainPage']);
          }
        }else{
          Swal.fire("Algo salio mal","Imposble generar el token de acceso",'error');
          this.LoginForm.reset();
          return;
        }
      },error:(err)=>{
        console.log('Login Error:',err.error.message);
        if(err.error.message === "User Suspended"){
          Swal.fire("Notificación","Su usuario fue suspendido, acuda con el responsable del sitio","info");
        }else{
          Swal.fire("Algo salio mal","Por favor revise sus credenciales",'warning');
        }
        this.LoginForm.reset();
        return;
      }
    })
  }

  ShowAndHidePassword(){
    if(this.type === 'password'){
      this.type="text";
      this.icon='bi bi-eye-fill'
    }else{
      this.type="password";
      this.icon='bi bi-eye-slash-fill'
    }
  }

  ForgotPasswordValidator(){
    if(this.LoginForm.value.Employee_ID === ""){
      Swal.fire("Error","Por favor escriba el número de nomina","error");
    }else{
      this.UsersService.ForgotMyPassword(Number(this.LoginForm.value.Employee_ID)).subscribe({
        next:(resp)=> {
          Swal.fire("Notificación","Revise su correo o de su jefe directo, se envio la nueva contraseña temporal","info");
        },error:(err)=>{
          if(err.status===404){
            Swal.fire("Error","Por favor valide el número de nomina o revise con su jefe inmediato que su usuario no este suspendido","error");
          }else{
            Swal.fire("Error","Algo impide el cambio de contraseña, intentelo nuevamente mas tarde","error");
          }
        }
      });
    }
    this.LoginForm.reset();
  }
}
