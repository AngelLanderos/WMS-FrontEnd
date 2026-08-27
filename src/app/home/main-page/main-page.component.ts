import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service';
import { Customer } from '../../customer/Interfaces/customer';
import Swal from 'sweetalert2';
import { User } from '../../shared/Interfaces/user';
import { WarehouseService } from '../../warehouse/Services/warehouse.service';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { ConversionService } from '../../shared/Services/conversion.service.js';
import moment from 'moment';

@Component({
  selector: 'app-main-page',
  standalone: false,
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.css'
})
export class MainPageComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);
  private WarehouseService = inject(WarehouseService);
  private ConversionsService = inject(ConversionService);

  Token:String='';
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
  ViewBand:boolean = true;

  Customers:Customer[]=[];
  Warehouses:Warehouse[]=[];
  SelectedWarehouse:String="";

  ngOnInit(): void {
    sessionStorage.removeItem('Customer');
    sessionStorage.removeItem("Warehouse");

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : "";

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    if(this.User.Role.valueOf() < 5 || this.User.Department !== "Operations"){
      if(this.User.SelectedWarehouse !== ''){
        this.SelectWarehouse(this.User.SelectedWarehouse);
      }else{
        this.GetAllWarehouses();
        this.ViewBand=true;
      }
    }else if(this.User.Department === "Operations" && this.User.Role.valueOf() > 4){
      this.SelectWarehouse(this.User.Area);
    }
  }

  GetAllCustomers(){
    this.CustomersService.GetAllCustomers(this.Token).subscribe({
      next:(resp)=>{
        this.Customers = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros de Clientes","error");
      }
    })
  }

  GetAllWarehouses(){
    this.WarehouseService.GetActiveWarehouses(this.Token).subscribe({
      next:(resp)=>{
        this.Warehouses = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros de Almacenes","error");
      }
    })
  }

  SelectWarehouse(Warehouse:String){
    this.CustomersService.GetWarehouseCustomers(Warehouse, this.Token).subscribe({
      next:(resp)=>{
        this.Customers = resp.data;
        this.User.SelectedWarehouse = Warehouse;
        sessionStorage.setItem("User",JSON.stringify(this.User));
        this.ViewBand = false;
        sessionStorage.setItem('Warehouse',Warehouse.valueOf());
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros de Clientes","error");
      }
    });
  }

  ChangeViewBand(){
    this.ViewBand=true;
    sessionStorage.removeItem('Warehouse');
    this.User.SelectedWarehouse = "";
    sessionStorage.setItem("User",JSON.stringify(this.User));
    this.GetAllWarehouses();

  }

  GoTo(Op:string,Name:String,id:String){
    let OptionName='';

    sessionStorage.setItem('Customer',id.toString());

    switch(Op){
      case '1':
        OptionName='Inventario';
        this.router.navigate(['/Inventory/InventoryList']);
        break;
      case '2':
        OptionName='Recibo';
        this.router.navigate(['/Inbound/InboundList']);
        break;
      case '3':
        OptionName='Salida';
        this.router.navigate(['/Outbound/OutboundList']);
        break;
      case '4':
        OptionName='Requerimiento';
        this.router.navigate(['/Requirement/RequirementList']);
        break;
      case '5':
        OptionName='Modulación';
        this.router.navigate(['/PutAway/PutAwayList']);
        break;
      case '6':
        OptionName='Plan de Embarques';
        this.router.navigate(['/ShipmentPlan/ShipmentPlanList']);
        break;
      case '7':
        OptionName='Plan de Recibos (ASN)';
        this.router.navigate(['/ReceiptPlan/ReceiptPlanList']);
        break;
      case '8':
        OptionName='Catálogo';
        this.router.navigate(['/Catalog/CatalogList']);
        break;
      case '9':
        OptionName='Recolección';
        this.router.navigate(['/Picking/PickingList']);
        break;
      case '10':
        OptionName='Inspección';
        this.router.navigate(['/Inspection/InspectionList']);
        break;
      case '11':
        OptionName='CycliclCounting';
        this.router.navigate(['/CyclicCounting/CyclicCoutingList']);
        break;
      default:
        break;

    }
  }

}
