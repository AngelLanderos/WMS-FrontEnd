import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer';
import { User } from '../../shared/Interfaces/user';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service';
import Swal from 'sweetalert2';
import { CycliclCounting } from '../Interfaces/cyclicl-counting';

@Component({
  selector: 'app-cyclic-counting-list',
  standalone: false,
  templateUrl: './cyclic-counting-list.component.html',
  styleUrl: './cyclic-counting-list.component.css',
})
export class CyclicCountingListComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);

  Token:String='';
  CustomerID:String='';
  Warehouse:String='';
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

  Filter:any;
  FilterOption:String='2';

  busqueda:any;
  pages:number[]=[1,1];

  CyclicCounts:CycliclCounting[]=[];
  
  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Home/MainPage']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        if(this.Customer.ShortName === "UNIPRES"){
          this.FilterOption = "1";
        }
        // this.GetInboundsByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GoToDetails(DataValue:string){
    sessionStorage.setItem('FilterOption', this.FilterOption.toString());
    sessionStorage.setItem('DataValue',DataValue);
    this.router.navigate(['/Inbound/InboundDetail']);
  }
}
