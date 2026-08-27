import { Component, HostListener, inject, OnInit } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import { Requirement } from '../../requirement/Interfaces/requirement.js';
import { RequirementService } from '../../requirement/Services/requirement.service.js';
import { ConversionService } from '../../shared/Services/conversion.service.js';
import Swal from 'sweetalert2';
import { InspectionService } from '../Services/inspection.service.js';
import { Inspection } from '../Interfaces/inspection.js';

@Component({
  selector: 'app-inspection-detail',
  standalone: false,
  templateUrl: './inspection-detail.component.html',
  styleUrl: './inspection-detail.component.css'
})
export class InspectionDetailComponent implements OnInit{

  private CustomersService =inject(CustomerService);
  private RequirementsService = inject(RequirementService);
  private ConversionsService = inject(ConversionService);
  private InspectionsService = inject(InspectionService);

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

  InspectionFolio:String='';
  InspectionName:String='';

  RequirementDetails:Requirement[]=[];
  InspectionDetails:Inspection[]=[];

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxRequirementFolio = sessionStorage.getItem("InspectionFolio");
    this.InspectionFolio = AuxRequirementFolio ? AuxRequirementFolio : '';

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Inspection/InspectionList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        // this.GetRequirementDetils();
        this.GetInspectionDetails();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }

  GetRequirementDetils(){
    // this.RequirementsService.GetRequirementDetails(this.Warehouse,this.Customer.Name,this.RequirementFolio,this.Token).subscribe({
    //   next:(resp)=>{
    //     if(resp === null){
    //       Swal.fire("Notificación","No hay resusltado para la información solicitada","warning");
    //     }else{
    //       this.RequirementDetails = resp.data;
    //     }
    //   },error:(err)=>{
    //     Swal.fire("Error","Algo impide obtener la información del requerimiento","error");
    //   }
    // })
  }

  GetInspectionDetails(){
    this.InspectionsService.GetInspectionDetails(this.Warehouse,this.Customer.ShortName,this.InspectionFolio,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Notificación","No hay resusltado para la información solicitada","warning");
        }else{
          this.InspectionDetails = resp.data;
          this.InspectionName = this.InspectionDetails[0].InspectionName;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información del requerimiento","error");
      }
    })
  }

  GetBoxes(Item:Inspection):Number{
    let Boxes:Number = 0;
    Boxes = Math.trunc(Item.PickedQuantity.valueOf() / Item.SNP.valueOf())
    return Boxes;
  }

  GetParts(Item:Inspection):Number{
    let Parts:Number = 0;
    Parts = Item.PickedQuantity.valueOf() % Item.SNP.valueOf();
    return Parts;
  }

  StartInspection(){
    this.RequirementsService.UpdateRequirementStatus(this.InspectionFolio,"In Inspection","Inspect",this.Token).subscribe({
      next:(resp)=>{
        console.log("Se actualizo correctamente el estatus del requerimiento In Inspection");
      },error:(err)=>{
        Swal.fire("Error","Algo impide actualizar la información","error");
      }
    });

    this.router.navigate(["/Inspection/NewInspection"])
  }
}
