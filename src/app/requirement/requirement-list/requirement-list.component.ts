import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import { NumberOfBoxes, RequirementsByCustomer } from '../Interfaces/requirement.js';
import { RequirementService } from '../Services/requirement.service.js';
import { ExcelNumberOfBoxes } from '../../shared/Interfaces/general-response.js';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel.js';
import moment from 'moment';

@Component({
  selector: 'app-requirement-list',
  standalone: false,
  templateUrl: './requirement-list.component.html',
  styleUrl: './requirement-list.component.css'
})
export class RequirementListComponent implements OnInit {

  private CustomersService = inject(CustomerService);
  private RequirementsService = inject(RequirementService);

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

  StartDate:String='';
  EndDate:String='';

  NumberOfBoxes:NumberOfBoxes[]=[];
  ExcelNumberOfBoxes:ExcelNumberOfBoxes[]=[];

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
        this.GetRequirementsByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }

  GetRequirementsByCustomer(){
    let Match = {"Warehouse":this.Warehouse,"Customer":this.Customer.ShortName,Status:"Active"}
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

  GoToDetails(RequirementFolio:string){
    sessionStorage.setItem("RequirementFolio",RequirementFolio);
    this.router.navigate(["/Requirement/RequirementDetail"])
  }

  NumberOfBoxesBetweenTwoDates(){
    console.log("Start Date: ",this.StartDate,", EndDate: ",this.EndDate);
    this.RequirementsService.GetCustomerRequirementsBetweenTwoDates(this.Customer.ShortName,this.StartDate,this.EndDate,this.Token).subscribe({
      next:(resp)=>{
        this.NumberOfBoxes = resp.data;
        this.ExportNumberOfBoxesToExcel();
      },error:(err)=>{

      }
    })
  }
  
  ExportNumberOfBoxesToExcel(){
    this.NumberOfBoxes.forEach((element)=>{
      this.ExcelNumberOfBoxes.push({
        DeliveryDate:element._id.DeliveryDate,
        RequirementName:element._id.RequirementName,
        SKU:element._id.SKU,
        Descriptión:element._id.Description,
        SNP:element._id.SNP,
        TotalParts:element.Total,
        TotalBoxes: Number((element.Total.valueOf()/element._id.SNP.valueOf()).toFixed(2))
      })
    });

    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Billing Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.ExcelNumberOfBoxes,`Volumen de Cajas ${this.Customer.ShortName} - ${this.Warehouse}`)
  }

}
