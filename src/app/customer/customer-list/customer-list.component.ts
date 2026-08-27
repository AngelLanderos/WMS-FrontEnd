import { Component, inject, OnInit } from '@angular/core';
import { CustomerService } from '../Services/customer.service';
import { User } from '../../shared/Interfaces/user';
import { Customer } from '../Interfaces/customer';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-customer-list',
  standalone: false,
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css'
})
export class CustomerListComponent implements OnInit{

  private CustomersService = inject(CustomerService);

  private router = inject(Router);

  Token:String = '';
  WarehouseName:String='';
  Customers:Customer[]=[];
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

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : "";

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxWarehouseName = sessionStorage.getItem("Warehouse");
    this.WarehouseName = AuxWarehouseName ? AuxWarehouseName : "";

    if(this.User.Role.valueOf() > 4){
      this.GetWarehouseCustomers();
    }else{
      this.GetAllCustomers();
    }
    
  }

  GetAllCustomers(){
    this.CustomersService.GetAllCustomers(this.Token).subscribe({
      next:(resp)=>{
        this.Customers = resp.data;
        console.log("Customers: ",this.Customers);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener la información de los clientes","error");
      }
    })
  }

  GetWarehouseCustomers(){
    this.CustomersService.GetWarehouseCustomers(this.WarehouseName,this.Token).subscribe({
      next:(resp)=>{
        this.Customers = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener la información de los clientes","error");
      }
    })
  }

  GoTo(Name:String, ID:String){
    sessionStorage.setItem("CustomerName",Name.toString())
    sessionStorage.setItem("CustomerID",ID.toString());
    this.router.navigate(["Customer/CustomerDetail"])
  }

}
