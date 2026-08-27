import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer.js';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import { RequirementService } from '../../requirement/Services/requirement.service.js';
import { RequirementsByCustomer } from '../../requirement/Interfaces/requirement.js';
import { InspectionService } from '../Services/inspection.service.js';
import { InspectionsByCustomer } from '../Interfaces/inspection.js';

@Component({
  selector: 'app-inspection-list',
  standalone: false,
  templateUrl: './inspection-list.component.html',
  styleUrl: './inspection-list.component.css'
})
export class InspectionListComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private RequirementsService = inject(RequirementService);
  private InspectionsService = inject(InspectionService);

  private router = inject(Router);

  pages:number=1;
  busqueda:any;
  itemsPerPage:number=18;


  Token:String = '';
  CustomerID:String = '';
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
  Warehouse:String = '';

  Requirements:RequirementsByCustomer[]=[];
  Inspections:InspectionsByCustomer[]=[];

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
        // this.GetRequirementsByCustomer();
        this.GetInspectionsByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetRequirementsByCustomer(){
    let Match = {"Warehouse":this.Warehouse,"Customer":this.Customer.ShortName,Location:"Inspect"}
    this.RequirementsService.GetRequirementsByCustomer(Match,this.Token).subscribe({
      next:(resp)=>{
        if(resp===null){
          Swal.fire("Notificación","No hay requerimientos pendientes","info");
        }else{
          this.Requirements = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

  GetInspectionsByCustomer(){
    this.InspectionsService.GetInspectionsByCustomer(this.Warehouse,this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp===null){
          Swal.fire("Notificación","No hay inspecciones pendientes","info");
        }else{
          this.Inspections = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

  GoToDetails(Item:RequirementsByCustomer){
    sessionStorage.setItem("InspectionFolio",Item._id.Folio.toString());
    this.router.navigate(["Inspection/InspectionDetail"]);
  }
}
