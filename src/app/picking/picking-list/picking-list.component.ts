import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer.js';
import Swal from 'sweetalert2';
import { CustomerService } from '../../customer/Services/customer.service.js';
import { RequirementsByCustomer } from '../../requirement/Interfaces/requirement.js';
import { RequirementService } from '../../requirement/Services/requirement.service.js';
import { PickingService } from '../Services/picking.service.js';
import { Picking, PickingByCusotmer } from '../Interfaces/picking.js';

@Component({
  selector: 'app-picking-list',
  standalone: false,
  templateUrl: './picking-list.component.html',
  styleUrl: './picking-list.component.css'
})
export class PickingListComponent implements OnInit{

  private CustomersService =inject(CustomerService);
  private RequirementsService = inject(RequirementService);
  private PickingsService = inject(PickingService);

  private router = inject(Router);

  busqueda:any;
  pages:number=1;
  itemsPerPage:number=6;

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

  Requirements:RequirementsByCustomer[]=[];
  Pickings:PickingByCusotmer[]=[];

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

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
        this.GetPickingsByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }

  GetPickingsByCustomer(){
    this.PickingsService.GetPickingsByCustomer(this.Warehouse,this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Notificación","No hay recolecciones pendientes","info");
        }else{
          this.Pickings = resp.data
          console.log("Pickings: ",this.Pickings);
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

  GoToDetails(Item:PickingByCusotmer){
    sessionStorage.setItem("PickingFolio",Item._id.Folio.toString());
    sessionStorage.setItem("PickingName",Item._id.Name.toString());
    this.router.navigate(["Picking/PickingDetail"]);
  }

}
