import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../shared/Interfaces/user';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Customer } from '../Interfaces/customer';
import Swal from 'sweetalert2';
import { CustomerService } from '../Services/customer.service';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { WarehouseService } from '../../warehouse/Services/warehouse.service';

@Component({
  selector: 'app-customer-detail',
  standalone: false,
  templateUrl: './customer-detail.component.html',
  styleUrl: './customer-detail.component.css'
})
export class CustomerDetailComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);
  private WarehouseService = inject(WarehouseService);

  UpdateCustomerForm = new FormGroup({
    ShortName: new FormControl({value:'', disabled:true}),
    FullName: new FormControl({value:'', disabled:true}),
    LabelType: new FormControl({value:-1, disabled:true}),
    PickingType: new FormControl({value:-1, disabled:true}),
    Status: new FormControl({value:false, disabled:true}),
    Type: new FormControl({value:'', disabled:true})
  });

  CustomerID:String='';
  UpdateCustomer:Customer={
    _id: "",
    ShortName: "",
    FullName: "",
    Warehouses: [],
    LabelType: 0,
    PickingListType: 0,
    Status: false,
    Type: ""
  }
  WarehouseFromCustomer:String[]=[];
  Warehouses:Warehouse[]=[];
  AvailableWarehousesToAdd:Warehouse[]=[];
  NewWarehouseToAdd:String="";

  EditCustomer:Boolean = false;

  User:User = {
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
    let AuxToken = sessionStorage.getItem('JWT');
    this.Token = AuxToken ? AuxToken : "";

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxCustomerID = sessionStorage.getItem("CustomerID");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Customer/CustomerList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.UpdateCustomer = resp.data;
        this.WarehouseFromCustomer = this.UpdateCustomer.Warehouses
        this.UpdateCustomerForm.patchValue({
          ShortName: this.UpdateCustomer.ShortName.valueOf(),
          FullName: this.UpdateCustomer.FullName.valueOf(),
          LabelType: this.UpdateCustomer.LabelType === undefined ? 0 :this.UpdateCustomer.LabelType.valueOf(),
          PickingType: this.UpdateCustomer.PickingListType === undefined ? 0 :this.UpdateCustomer.PickingListType.valueOf(),
          Status: this.UpdateCustomer.Status.valueOf(),
          Type: this.UpdateCustomer.Type.valueOf()
        })
        // this.GetASNDetails();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetAllWarehouses(){
    this.WarehouseService.GetAllWarehouses(this.Token).subscribe({
      next:(resp)=>{
        this.Warehouses = resp.data;
        let aux = this.Warehouses.filter(element => !this.WarehouseFromCustomer.includes(element.Name));
        this.AvailableWarehousesToAdd = aux.filter(element => element.Status !== false);
        console.log("Available Warehouse To Add: ",this.AvailableWarehousesToAdd);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros de Almacenes","error");
      }
    })
  }

  EnableFormtoEdit(){
    if(this.EditCustomer){
      this.UpdateCustomerForm.controls["ShortName"].enable();
      this.UpdateCustomerForm.controls["ShortName"].addValidators(Validators.required);
      this.UpdateCustomerForm.controls["ShortName"].updateValueAndValidity();
      this.UpdateCustomerForm.controls["FullName"].enable();
      this.UpdateCustomerForm.controls["FullName"].addValidators(Validators.required);
      this.UpdateCustomerForm.controls["FullName"].updateValueAndValidity();
      this.UpdateCustomerForm.controls["LabelType"].enable();
      this.UpdateCustomerForm.controls["LabelType"].addValidators([Validators.required,Validators.min(0)]);
      this.UpdateCustomerForm.controls["LabelType"].updateValueAndValidity();
      this.UpdateCustomerForm.controls["PickingType"].enable();
      this.UpdateCustomerForm.controls["PickingType"].addValidators([Validators.required,Validators.min(0)]);
      this.UpdateCustomerForm.controls["PickingType"].updateValueAndValidity();
      this.UpdateCustomerForm.controls["Status"].enable();
      this.UpdateCustomerForm.controls["Status"].addValidators(Validators.required);
      this.UpdateCustomerForm.controls["Status"].updateValueAndValidity();
      this.UpdateCustomerForm.controls["Type"].enable();
      this.UpdateCustomerForm.controls["Type"].addValidators(Validators.required);
      this.UpdateCustomerForm.controls["Type"].updateValueAndValidity();
    }else{
      this.UpdateCustomerForm.disable();
    }
  }
  
  AddNewWarehouseToCustomer(){
    if(this.NewWarehouseToAdd !== ""){
      this.WarehouseFromCustomer.push(this.NewWarehouseToAdd);
    }else{
      Swal.fire("Error","No ha seleccinado un almacen","warning");
    }
  }

  RemoveWarehouseFromCustomer(Name:String){
    if(this.WarehouseFromCustomer.length>1){
      let WarehousesAux = this.WarehouseFromCustomer.filter(element => element !== Name);
      this.WarehouseFromCustomer = WarehousesAux;
    }else{
      Swal.fire("Error","El cliente debe de estar por lo menos en un almacen","warning");
    }
  }

  SaveChanges(){
    this.UpdateCustomer.ShortName = String(this.UpdateCustomerForm.value.ShortName);
    this.UpdateCustomer.FullName = String(this.UpdateCustomerForm.value.FullName);
    this.UpdateCustomer.LabelType = Number(this.UpdateCustomerForm.value.LabelType);
    this.UpdateCustomer.PickingListType = Number(this.UpdateCustomerForm.value.PickingType);
    this.UpdateCustomer.Type = String(this.UpdateCustomerForm.value.Type);
    this.UpdateCustomer.Status = (String(this.UpdateCustomerForm.value.Status) === "false" ? false : true);
    this.UpdateCustomer.Warehouses = this.WarehouseFromCustomer;

    console.log("Updated Customer: ",this.UpdateCustomer);

    this.CustomersService.UpdateCustomer(this.UpdateCustomer,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo el cliente de manera satisfactoria","success");
      },error:(err)=>{
        Swal.fire("Error","No fue posible actualizar el cliente","error");
      }
    })
  }
}
