import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service';
import { Customer } from '../../customer/Interfaces/customer';
import Swal from 'sweetalert2';
import { InboundService } from '../Services/inbound.service.js';
import { Inbound, InboundsByCustomerAndContainer, InboundsByCustomerAndOtherData } from '../Interfaces/inbound.js';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { User } from '../../shared/Interfaces/user';
import { CatalogService } from '../../catalog/Services/catalog.service';
import moment from 'moment';
import { CreateExcel } from '../../shared/Utilities/exportExcel';

@Component({
  selector: 'app-inbound-list',
  standalone: false,
  templateUrl: './inbound-list.component.html',
  styleUrl: './inbound-list.component.css'
})
export class InboundListComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);
  private InboundsService = inject(InboundService);
  private CatalogsService = inject(CatalogService);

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
  itemsPerPage:number=24;

  OtherDataInbounds:InboundsByCustomerAndOtherData[]=[];
  ContainerInbounds:InboundsByCustomerAndContainer[]=[];
  InboundsForReport:Inbound[]=[];

  RegisterType:String = "1";
  MaterialOrProductsBand:Boolean=false;
  PackagingMaterialBand:Boolean=true;
  EmptyEquipmentBand:Boolean=true;

  MaterialOrProductsCatalogBand:Boolean=false;
  PackagingMaterialCatalogBand:Boolean=false;
  EmptyEquipmentCatalogBand:Boolean=false;

  StartDateReport:String=moment().format("YYYY-MM-DD");
  EndDateReport:String=moment().format("YYYY-MM-DD");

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
        this.GetInboundsByCustomer();
        this.GetCatalogsByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetInboundsByCustomer(){
    this.OtherDataInbounds = [];
    switch(this.FilterOption){
      case '1': //Fecha
        this.Filter = "$InboundDate";
        break;
      case '2': default://Contenedor
        this.InboundsService.GetInboundsByCustomerAndContainer(this.Customer.ShortName,this.Warehouse,this.Token).subscribe({
          next:(resp)=>{
            if(resp === null){
              Swal.fire("Notificación","El cliente no cuenta con ningun recibo registrado","info");
            }else{
              this.ContainerInbounds = resp.data;
            }
          },error:(err)=>{
            Swal.fire("Error","Algo impide obtener la infromación","error");
          }
        });
        break;
      case '3': //SKU
        this.Filter = "$SKU";
        break;
      case '4': //EAN
        this.Filter = "$EAN";
        break;
      case '5': //N°. Parte
        this.Filter = {"$ifNull":["$PartNumber",{"ifNull":["$Equivalent",false]}]};
        break;
      case '6': //Factura
        this.Filter = "$Invoice";
        break;
      case '7': //Lote
        this.Filter = "$Lot";
        break;
      case '8': //N°. Serial
        this.Filter = "$SerialNumber";
        break;
      case '9': //Packing List
        this.Filter = "$PackingList";
        break;
      case '10': //Origen
        this.Filter = "$Origin";
        break;
      case '11': //Destino
        this.Filter = "$Destination";
        break;
    }
    if(this.FilterOption !== '2'){
      this.InboundsService.GetInboundsByCustomerAndOtherData(this.Customer.ShortName,this.Warehouse,this.Filter,this.Token).subscribe({
        next:(resp)=>{
          this.OtherDataInbounds = resp.data;
        },error:(err)=>{
          Swal.fire("Error","Algo impide obtener la infromación","error");
        }
      })
    }
  }

  GetPackingMaterialsInboundsByCustomer(){
    this.OtherDataInbounds = [];
    console.log("Option: ",this.FilterOption);
    switch(this.FilterOption){
      case '1': default:
        this.Filter = "$InboundDate";
        break;
      case '2':
        this.Filter = "$Description";
        break;
      case '3':
        this.Filter = "$Invoice";
        break;
      case '4':
        this.Filter = "$PurchaseOrder";
        break;
      case '5':
        this.Filter = "$Status";
        break;
    }
    console.log("Filter: ",this.Filter);
    this.InboundsService.GetPackingMaterialInboundsByCustomerAndOtherData(this.Customer.ShortName,this.Warehouse,this.Filter,this.Token).subscribe({
      next:(resp)=>{
        this.OtherDataInbounds = resp.data;
        console.log("OtherDataInbounds: ",this.OtherDataInbounds);
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la infromación","error");
      }
    });
  }

  GoToDetails(DataValue:string,Type:Number){
    sessionStorage.setItem('FilterOption', this.FilterOption.toString());
    sessionStorage.setItem('DataValue',DataValue);
    sessionStorage.setItem('Type',String(Type));
    this.router.navigate(['/Inbound/InboundDetail']);
  }

  GoToContinue(InboundFolio:string){
    console.log("Inbound Folio: ",InboundFolio);

    sessionStorage.setItem('InboundFolio',InboundFolio);
    sessionStorage.setItem('InboundContinueBand','true');
  }

  VerifyEditDisponibility(InboundDate:Date):boolean{
    let DisponibilityDate = new Date(InboundDate),result = true,Today = new Date(Date.now());

    DisponibilityDate.setDate(DisponibilityDate.getDate() + 2);

    if(Today <= DisponibilityDate){
      result = false;
    }else{
      result = true;
    }

    return result;
  }

  ChangeRegisterType(){
    switch(this.RegisterType){
      case "1": default:
        this.MaterialOrProductsBand = false;
        this.PackagingMaterialBand = true;
        this.EmptyEquipmentBand = true;
        if(this.Customer.ShortName === "UNIPRES"){
          this.FilterOption = "1";
        }else{
          this.FilterOption = "2";
        }
        this.GetInboundsByCustomer();
        break;
      case "2":
        this.MaterialOrProductsBand = true;
        this.PackagingMaterialBand = false;
        this.EmptyEquipmentBand = true;
        this.FilterOption = "1";
        this.GetPackingMaterialsInboundsByCustomer();
        break;
      case "3":
        this.MaterialOrProductsBand = true;
        this.PackagingMaterialBand = true;
        this.EmptyEquipmentBand = false;
        this.FilterOption = "1";
        break;
    }
  }

  GetCatalogsByCustomer(){
    let Filter = {Customer:this.Customer.ShortName,Type:1}
    this.CatalogsService.GetMaterialsOrProductsCatalogByCustomer(Filter,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          this.MaterialOrProductsCatalogBand = false;
        }else{
          this.MaterialOrProductsCatalogBand = true;
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible determinar si el cliente cuenta con Materiales o Productos","error");
      }
    });

    this.CatalogsService.GetPackingMaterialsCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          this.PackagingMaterialCatalogBand = false;
        }else{
          this.PackagingMaterialCatalogBand = true;
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible determinar si el cliente cuenta con Materiales o Productos","error");
      }
    });

    this.CatalogsService.GetEmptyEquipmentCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          this.EmptyEquipmentCatalogBand = false;
        }else{
          this.EmptyEquipmentCatalogBand = true;
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible determinar si el cliente cuenta con Materiales o Productos","error");
      }
    });
  }

  GetInboundsRecordsForASpecificTimePeriod(){
    this.InboundsService.GetInboundsRecordsForASpecificTimePeriod(this.StartDateReport,this.EndDateReport,this.Warehouse,this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          this.InboundsForReport = resp.data;
          this.ExportInboundExcelReport();
        }
      },error:(err)=>{

      }
    })
  }

  ExportInboundExcelReport(){
    let AmountOfPallets=0, PalletFolios:String[]=[];

    this.InboundsForReport.forEach(element=>{
      if(!PalletFolios.includes(element.PalletFolio)){
        PalletFolios.push(element.PalletFolio);
        AmountOfPallets++
      }
    });

    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inbounds Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["From:",moment(this.StartDateReport.toString()).format("DD/MM/YYYY")],["Through:",moment(this.EndDateReport.toString()).format("DD/MM/YYYY")],["Customer:",this.Customer.FullName],["Amount of Pallets Received:",AmountOfPallets]],this.InboundsForReport,`Inbounds Report From ${moment(this.StartDateReport.toString()).format("DD-MM-YYYY")} Through ${moment(this.EndDateReport.toString()).format("DD-MM-YYYY")}_`+this.Customer.ShortName);
  }

}
