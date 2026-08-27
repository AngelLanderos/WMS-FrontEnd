import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer';
import { User } from '../../shared/Interfaces/user';
import { CustomerService } from '../../customer/Services/customer.service';
import { InboundService } from '../Services/inbound.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edit-inbounds',
  standalone: false,
  templateUrl: './edit-inbounds.component.html',
  styleUrl: './edit-inbounds.component.css',
})
export class EditInboundsComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private InboundsService = inject(InboundService);
  private router = inject(Router);

  busqueda:any;
  pages:number=1;
  itemsPerPage:number=15;

  Token:String='';
  Warehouse:String='';
  CustomerID:String='';
  Customer:Customer={
    _id: "",
    ShortName: "",
    FullName:"",
    Warehouses: [],
    LabelType:0,
    PickingListType:0,
    Status:false,
    Type:""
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
    InUse: true,
    Status: "",
    Mail: "",
    Department: "",
    Area: "",
    SelectedWarehouse:""
  }

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Inbound/InboundDetail']);
  }


  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }
}
