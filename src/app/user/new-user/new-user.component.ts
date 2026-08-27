import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { User } from '../../shared/Interfaces/user';
import { UserService } from '../Services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-user',
  standalone: false,
  templateUrl: './new-user.component.html',
  styleUrl: './new-user.component.css'
})
export class NewUserComponent implements OnInit {

  private UsersService = inject(UserService);

  private router = inject(Router);

  NewUserForm = new FormGroup({
    Employee_ID: new FormControl({value:0, disabled:false},Validators.required),
    Name: new FormControl({value:"",disabled:true},Validators.required),
    LastName: new FormControl({value:"",disabled:true},Validators.required),
    SecondLastName: new FormControl({value:"",disabled:true},Validators.required),
    Position: new FormControl({value:"",disabled:true},Validators.required),
    Boss: new FormControl({value:"",disabled:true},Validators.required),
    Type: new FormControl({value:"",disabled:true},Validators.required),
    InUse: new FormControl({value:true,disabled:true},Validators.required),
    Status: new FormControl({value:"",disabled:true},Validators.required),
    Mail: new FormControl({value:"",disabled:true},[Validators.required,Validators.email]),
    Department: new FormControl({value:"",disabled:true},Validators.required),
    Area: new FormControl({value:"",disabled:true},Validators.required)
  });

  MailChekedBand:boolean=true;
  SecondLastNameChekedBand:boolean=true;
  MailValidUserBand:boolean=true;
  SecondLastNameValidUserBand:boolean=true;

  NewUser:User={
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

  Bosses:User[]=[];

  Token:String='';

  ngOnInit(): void {
    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxToken = sessionStorage.getItem('JWT');
    this.Token = AuxToken ? AuxToken : "";
  }

  GoBack(){
    this.router.navigate(['User/UserList']);
  }

  ChangeMailStatus(){
    if(this.MailChekedBand){
      this.NewUserForm.controls.Mail.disable();
      this.MailChekedBand=false;
    }else{
      this.NewUserForm.controls.Mail.enable();
      this.MailChekedBand=true;
    }
  }

  ChangeSecondLastNameStatus(){
    if(this.SecondLastNameChekedBand){
      this.NewUserForm.controls.SecondLastName.disable();
      this.SecondLastNameChekedBand=false;
    }else{
      this.NewUserForm.controls.SecondLastName.enable();
      this.SecondLastNameChekedBand=true;
    }
  }

  SelectedPosition(){
    if(this.NewUserForm.value.Position === "01-General Manager"){
      this.NewUserForm.controls.Boss.disable();
    }else{
      this.NewUserForm.controls.Boss.enable();
    }

    if(this.NewUserForm.value.Position === "01-General Manager" || this.NewUserForm.value.Position === "02-Director of Operations" || this.NewUserForm.value.Position === "03-Deputy General Manager" || this.NewUserForm.value.Position === "04-Sr. Manager" ){
      this.NewUserForm.controls.Area.disable();
    }else{
      this.NewUserForm.controls.Area.enable();
    }

    let Role = Number(this.NewUserForm.value.Position?.toString().split(/-/)[0]);

    console.log("Rol: ",Role);

    this.UsersService.GetPotencialBosses(Role,this.Token).subscribe({
      next:(resp)=>{
        if(resp===null){
          Swal.fire('Advertencia','No existe un usuario con mayor gerarquia',"warning");
        }else{
          this.Bosses=resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo salio mal","error");
      }
    });
  }

  ValidateIfUserAlredyExists(){
    this.UsersService.ValidateIfUserAlredyExist(Number(this.NewUserForm.value.Employee_ID),this.Token).subscribe({
      next:(resp)=>{
        if(resp.status===200){
          this.NewUserForm.enable();
          this.NewUserForm.controls.Boss.disable();
          this.MailValidUserBand=false;
          this.SecondLastNameValidUserBand=false;
        }
      },error:(err)=>{
        if(err.status === 409){
          Swal.fire("Advertencia","El número de nomina ya esta en uso","error");
        }else if(err.status === 500){
          Swal.fire("Notificación","Ocurrio un error inesperado","error")
        }
      }
    })
  }

  OnSubmit(){
    if(this.NewUserForm.invalid){
      Swal.fire('Notificación','Algo salio mal, revise los datos ingresados','error');
      return;
    }
    let Roll_Position = String(this.NewUserForm.value.Position).split(/-/);
    this.NewUser = {
      Employee_ID: Number(this.NewUserForm.value.Employee_ID),
      Password:"",
      Name:String(this.NewUserForm.value.Name),
      LastName:String(this.NewUserForm.value.LastName),
      SecondLastName:(this.NewUserForm.controls.SecondLastName.enabled ? String(this.NewUserForm.value.SecondLastName):""),
      Position: Roll_Position[1],
      Role: Number(Roll_Position[0]),
      Boss:String(this.NewUserForm.value.Boss),
      Type:String(this.NewUserForm.value.Type),
      InUse:true,
      Status:String(this.NewUserForm.value.Status),
      Mail:(this.NewUserForm.controls.Mail.enabled ? String(this.NewUserForm.value.Mail):""),
      Department: String(this.NewUserForm.value.Department),
      Area: (this.NewUserForm.controls.Area.enabled ? String(this.NewUserForm.value.Area) : "N/A"),
      SelectedWarehouse:""
    }

    this.UsersService.CreateNewUser(this.NewUser,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Usuario creado de manera exitosa","success");
        this.NewUserForm.reset();
      },error:(err)=>{
        Swal.fire("Error","Ocurrio un error que impidio la creación del usuario","error");
      }
    });
  }

}
