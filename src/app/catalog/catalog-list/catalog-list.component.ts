import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import { Customer } from '../../customer/Interfaces/customer.js';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { ComunicationService } from '../../shared/Services/comunication.service.js';
import { Router } from '@angular/router';
import { User } from '../../shared/Interfaces/user.js';

@Component({
  selector: 'app-catalog-list',
  standalone: false,
  templateUrl: './catalog-list.component.html',
  styleUrl: './catalog-list.component.css'
})
export class CatalogListComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private ComunicationsService = inject(ComunicationService);
  private router = inject(Router);

  CustomerID:String='';
  Customer:Customer = {
    _id: "",
    ShortName: "",
    FullName:"",
    Warehouses: [],
    LabelType:0,
    PickingListType:0,
    Status:false,
    Type:""
  }

  Token:String='';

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
    SelectedWarehouse: ""
  }

  ngOnInit(): void {
    let AuxCustomerID = sessionStorage.getItem('Customer');
    this.CustomerID = AuxCustomerID ? AuxCustomerID : "";

    let AuxToken = sessionStorage.getItem('JWT');
    this.Token = AuxToken ? AuxToken : "";

    let AuxUser = sessionStorage.getItem('User');
    this.User = AuxUser ? JSON.parse(AuxUser) : ''
    
    this.GetOneCustomer();
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GoToDetails(op:Number){
    this.ComunicationsService.SetCatalogType(op);
    sessionStorage.setItem("CatalogType",op.toString())

    this.router.navigate(['Catalog/CatalogDetail']);
  }

  GoBack(){
    this.router.navigate(['Home/MainPage']);
  }
}
