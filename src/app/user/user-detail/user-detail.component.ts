import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../Services/user.service.js';
import { User } from '../../shared/Interfaces/user.js';
import { ComunicationService } from '../../shared/Services/comunication.service.js';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';

@Component({
  selector: 'app-user-detail',
  standalone: false,
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css'
})
export class UserDetailComponent implements OnInit{

  private UsersService = inject(UserService);
  private ComunicationsService = inject(ComunicationService);

  private router = inject(Router);

  UpdateUserForm = new FormGroup({
    Employee_ID: new FormControl({value:0, disabled:true}),
    Name: new FormControl({value:'', disabled:true},Validators.required),
    LastName: new FormControl({value:'', disabled:true},Validators.required),
    SecondLastName: new FormControl({value:'', disabled:true}),
    Department: new FormControl({value:'', disabled:true},Validators.required),
    Area: new  FormControl({value:'', disabled:true},Validators.required),
    Position: new  FormControl({value:'', disabled:true},Validators.required),
    Role: new FormControl({value:0, disabled:true},Validators.required),
    Boss: new  FormControl({value:'', disabled:true},Validators.required),
    Type: new FormControl({value:'', disabled:true},Validators.required),
    InUse: new FormControl({value:false, disabled:true}),
    Status: new FormControl({value:'', disabled:true},Validators.required),
    Mail: new FormControl({value:'', disabled:true})
  })

  DetailUser:User={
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

  Bosses:User[]=[];

  Token:String='';

  Employee_ID:Number=0;

  EditUser:Boolean=false;

  SecondLastNameChekedBand:Boolean=false;
  MailChekedBand:Boolean=false;

  ngOnInit(): void {
    let AuxUser = sessionStorage.getItem("User");
    this.CurrentUser = AuxUser ? JSON.parse(AuxUser):"";

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : "";

    this.Employee_ID = this.ComunicationsService.GetEmployee_ID();

    if(this.Employee_ID === 0){
      let AuxEmployee_ID = sessionStorage.getItem("Employee_ID");
      this.Employee_ID = AuxEmployee_ID ? Number(AuxEmployee_ID) : 0
    }

    this.GetDetailUser();
  }

  GoBack(){
    this.router.navigate(['User/UserList']);
  }

  GetDetailUser(){
    this.UsersService.GetOneUser(this.Employee_ID,this.Token).subscribe({
      next:(resp)=>{
        this.DetailUser = resp.data;
        // console.log("User: ",this.DetailUser);
        this.UpdateUserForm.setValue({
          Employee_ID: Number(this.DetailUser.Employee_ID),
          Name: String(this.DetailUser.Name),
          LastName: String(this.DetailUser.LastName),
          SecondLastName: String(this.DetailUser.SecondLastName),
          Department: String(this.DetailUser.Department),
          Area: String(this.DetailUser.Area),
          Position:String(this.DetailUser.Position),
          Role: Number(this.DetailUser.Role),
          Boss: String(this.DetailUser.Boss),
          Type: String(this.DetailUser.Type),
          InUse: Boolean(this.DetailUser.InUse),
          Status: String(this.DetailUser.Status),
          Mail: String(this.DetailUser.Mail)
        });
        // console.log(this.UpdateUserForm.value);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener al información del usuario","error");
      }
    })
  }

  EnableFormtoEdit(){
    this.GetPosiblesBosses();
    if(this.EditUser){
      this.UpdateUserForm.controls["Employee_ID"].enable();
      this.UpdateUserForm.controls["Name"].enable();
      this.UpdateUserForm.controls["LastName"].enable();
      this.DetailUser.SecondLastName !== "" ? this.UpdateUserForm.controls["SecondLastName"].enable() : "";
      this.DetailUser.SecondLastName !== "" ? this.SecondLastNameChekedBand = true : this.SecondLastNameChekedBand=false;
      this.UpdateUserForm.controls["Department"].enable();
      this.UpdateUserForm.controls["Area"].enable();
      this.UpdateUserForm.controls["Role"].enable();
      this.UpdateUserForm.controls["Position"].enable();
      this.UpdateUserForm.controls["Boss"].enable();
      this.DetailUser.Mail !== "" ? this.UpdateUserForm.controls["Mail"].enable() : "";
      this.DetailUser.Mail !== "" ? this.MailChekedBand=true : this.MailChekedBand=false;
      this.UpdateUserForm.controls["Type"].enable();
      this.UpdateUserForm.controls["Status"].enable();
    }else{
      this.UpdateUserForm.disable();
      this.MailChekedBand=false;
      this.SecondLastNameChekedBand=false;
    }
  }

  ChangeSecondLastNameStatus(){
    if(this.SecondLastNameChekedBand){
      this.UpdateUserForm.controls.SecondLastName.disable();
      this.SecondLastNameChekedBand=false;
    }else{
      this.UpdateUserForm.controls.SecondLastName.enable();
      this.SecondLastNameChekedBand=true;
    }
  }

  ChangeMailStatus(){
    if(this.EditUser){
      if(this.MailChekedBand){
        this.UpdateUserForm.controls.Mail.disable();
        this.MailChekedBand=false;
      }else{
        this.UpdateUserForm.controls.Mail.enable();
        this.MailChekedBand=true;
      }
    }
  }

  GetPosiblesBosses(){
    this.UsersService.GetPotencialBosses(Number(this.UpdateUserForm.value.Role),this.Token).subscribe({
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

  ChangeRolByPosition(){
    let Rol:String='';
    switch(String(this.UpdateUserForm.value.Position)){
      case "Developer":
        Rol = "0"
        break;
      case "General Manager":
        Rol = "1"
        break;
      case "Director of Operations":
        Rol = "2"
        break;
      case "Deputy General Manager":
        Rol = "3"
        break;
      case "Sr. Manager":
        Rol = "4"
        break;
      case "Manager":
        Rol = "5"
        break;
      case "Jr. Manager":
        Rol = "6"
        break;
      case "Management Assistant":
        Rol = "7"
        break;
      case "Warehouse Supervisor":
        Rol = "8"
        break;
      case "Supervisor":
        Rol = "9"
        break;
      case "Operations Leader":
        Rol = "10"
        break;
      case "Quality Inspector":
        Rol = "11"
        break;
      case "Data Entry Clerk":
        Rol = "12"
        break;
      case "Forklift Operator":
        Rol = "13"
        break;
      case "Warehouse Clerk":
        Rol = "14"
        break;
      default:
        Rol = ''
        break;
    }

    this.UpdateUserForm.patchValue({
      Role:Number(Rol)
    });
  }

  OnSubmit(){
    this.DetailUser={
      Employee_ID: Number(this.UpdateUserForm.value.Employee_ID),
      Password:"",
      Name: String(this.UpdateUserForm.value.Name),
      LastName: String(this.UpdateUserForm.value.LastName),
      SecondLastName: (this.SecondLastNameChekedBand ? String(this.UpdateUserForm.value.SecondLastName): ""),
      Position: String(this.UpdateUserForm.value.Position),
      Role: Number(this.UpdateUserForm.value.Role),
      Boss: String(this.UpdateUserForm.value.Boss),
      Type: String(this.UpdateUserForm.value.Type),
      InUse: (String(this.UpdateUserForm.value.Status)!=="Deleted" && String(this.UpdateUserForm.value.Status)!=="Suspended"? true:false),
      Status: String(this.UpdateUserForm.value.Status),
      Mail: (this.MailChekedBand ? String(this.UpdateUserForm.value.Mail) : ""),
      Department: String(this.UpdateUserForm.value.Department),
      Area: String(this.UpdateUserForm.value.Area),
      SelectedWarehouse:""
    }

    console.log(this.DetailUser);

    this.UsersService.UpdateOneUser(this.DetailUser,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo correctamente el Usuario","success");
      },error:(err)=>{
        Swal.fire("Error","No se pudo realizar la actualización del Usuario","error");
      }
    })
  }


}
