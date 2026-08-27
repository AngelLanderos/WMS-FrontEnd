import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Customer } from '../Interfaces/customer';
import { CustomerService } from '../Services/customer.service';
import Swal from 'sweetalert2';
import { WarehouseService } from '../../warehouse/Services/warehouse.service';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { User } from '../../shared/Interfaces/user';

@Component({
  selector: 'app-new-customer',
  standalone: false,
  templateUrl: './new-customer.component.html',
  styleUrl: './new-customer.component.css'
})
export class NewCustomerComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private WarehouseService = inject(WarehouseService);

  NewCustomerForm:FormGroup = new FormGroup({});

  NewCustomer:Customer={
    _id: "",
    ShortName: "",
    FullName:"",
    Warehouses: [],
    LabelType:0,
    PickingListType:0,
    Status:false,
    Type:""
  }

  Warehouses:Warehouse[]=[];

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

  Token:String='';

  constructor(private fb: FormBuilder){
    this.NewCustomerForm = this.fb.group({
      ShortName: new FormControl('',Validators.required),
      FullName: new FormControl('',Validators.required),
      LabelType: new FormControl(0,Validators.required),
      PickingListType: new FormControl(0,Validators.required),
      Type: new FormControl("",Validators.required),
      Warehouses: this.fb.array([
        this.fb.control('',Validators.required)
      ])
    });
  }

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem('JWT');
    this.Token = AuxToken ? AuxToken : "";

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    this.GetAllWarehouses();
  }

  get WarehouseFormArray(){
    return this.NewCustomerForm.get('Warehouses') as FormArray;
  }

  addWarehouseField(){
    this.WarehouseFormArray.push(this.fb.control('',Validators.required));
  }

  removeWarehouseField(index:number){
    this.WarehouseFormArray.removeAt(index);
  }

  GetAllWarehouses(){
    this.WarehouseService.GetActiveWarehouses(this.Token).subscribe({
      next:(resp)=>{
        this.Warehouses = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los almacenes","error");
      }
    });
  }

  CreateNewCustomer(){
    this.NewCustomer.ShortName = this.NewCustomer.ShortName.toUpperCase();
    this.NewCustomer.FullName = this.NewCustomer.FullName.replace(/\s+/g, ' ').trim();
    this.NewCustomer.Warehouses.push(this.User.Area);
    this.NewCustomer.Status = true;

    this.CustomersService.CreateNewCustomer(this.NewCustomer,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Cliente creado de manera satisfactoria","success");
        this.NewCustomer={
          _id: "",
          ShortName: "",
          FullName:"",
          Warehouses: [],
          LabelType:0,
          PickingListType:0,
          Status:false,
          Type:""
        }
        // this.NewCustomer.Warehouses = [];
        // this.NewCustomer.Status = false;
      },error:(err)=>{
        Swal.fire("Error","Algo impidio que se creara el cliente","error");
      }
    });
  }

  OnSubmit(){
    this.NewCustomer = {
      _id:"",
      ShortName:String(this.NewCustomerForm.value.ShortName).toUpperCase(),
      FullName:String(this.NewCustomerForm.value.FullName).replace(/\s+/g, ' ').trim(),
      LabelType:Number(this.NewCustomerForm.value.LabelType),
      PickingListType:Number(this.NewCustomerForm.value.PickingListType),
      Type:String(this.NewCustomerForm.value.Type),
      Warehouses: this.NewCustomerForm.value.Warehouses.map((item: string) => item.toUpperCase()),
      Status:true
    }

    this.CustomersService.CreateNewCustomer(this.NewCustomer,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Cliente creado de manera satisfactoria","success");
        this.NewCustomerForm.reset();
      },error:(err)=>{
        Swal.fire("Error","Algo impidio que se creara el cliente","error");
      }
    });
  }

}
