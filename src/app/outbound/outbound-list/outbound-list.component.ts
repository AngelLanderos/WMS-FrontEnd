import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import { OutboundService } from '../Services/outbound.service.js';
import { OutboundsByCustomerAndOtherData, OutboundsByCustomerAndContainer, Outbound } from '../Interfaces/outbound.js';
import { User } from '../../shared/Interfaces/user.js';
import { CreateExcel } from '../../shared/Utilities/exportExcel.js';
import moment from 'moment';

@Component({
  selector: 'app-outbound-list',
  standalone: false,
  templateUrl: './outbound-list.component.html',
  styleUrl: './outbound-list.component.css'
})
export class OutboundListComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private OutboundsService = inject(OutboundService);

  private router = inject(Router);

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

  Filter:any;
  FilterOption:String='2';

  busqueda:any;
  pages:number[]=[1,1];
  itemsPerPage:number=24;

  OtherDataOutbounds:OutboundsByCustomerAndOtherData[]=[];
  ContainerOutbounds:OutboundsByCustomerAndContainer[]=[];

  StartDateReport:String='';
  EndDateReport:String='';

  OutboundsForReport:Outbound[]=[];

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
          this.FilterOption="1";
        }
        this.GetOutboundsByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetOutboundsByCustomer(){
    this.OtherDataOutbounds = [];
    switch(this.FilterOption){
      case '1':
        this.Filter = "$OutboundDate";
        break;
      case '2':
        this.OutboundsService.GetOutboundsByCustomerAndContainer(this.Customer.ShortName,this.Warehouse,this.Token).subscribe({
          next:(resp)=>{
            if(resp === null){
              Swal.fire("Notificación","El cliente no cuenta con ninguna salida registrada","info");
            }else{
              this.ContainerOutbounds = resp.data;
            }
          },error:(err)=>{
            Swal.fire("Error","Algo impide obtener la infromación","error");
          }
        })
        break;
      case '3':
        this.Filter = "$SKU";
        break;
      case '4':
        this.Filter = "$EAN";
        break;
      case '5':
        this.Filter = {"$ifNull":["$PartNumber",{"$ifNull":["$Equivalent",false]}]};
        break;
      case '6':
        this.Filter = "$Invoice";
        break;
      case '7':
        this.Filter = "$Lot";
        break;
      case '8':
        this.Filter = "$SerialNumber";
        break;
      case '9':
        this.Filter = "$PackingList";
        break;
      case '10':
        this.Filter = "$Origin";
        break;
      case '11':
        this.Filter = "$Destination"
        break;
    }

    if(this.FilterOption !== '2'){
      this.OutboundsService.GetOutboundsByCustomerAndOtherData(this.Customer.ShortName,this.Warehouse,this.Filter,this.Token).subscribe({
        next:(resp)=>{
          if(resp === null){
            Swal.fire("Notificación","El cliente no cuenta con ninguna salida registrada","info");
          }else{
            this.OtherDataOutbounds = resp.data;
          }
          
        },error:(err)=>{
          Swal.fire("Error","Algo impide obtener la infromación","error");
        }
      })
    }
  }

  GoToDetails(DataValue:string){
    sessionStorage.setItem('FilterOption', this.FilterOption.toString());
    sessionStorage.setItem('DataValue',DataValue);
    this.router.navigate(['/Outbound/OutboundDetail']);
  }

  GetOutboundsRecordsForASpecificTimePeriod(){
    this.OutboundsService.GetOutboundsRecordsForASpecificTimePeriod(this.StartDateReport,this.EndDateReport,this.Warehouse,this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          this.OutboundsForReport = resp.data;
          this.ExportInboundExcelReport();
        }
      },error:(err)=>{

      }
    })
  }

  ExportInboundExcelReport(){
    let AmountOfPallets=0, PalletFolios:String[]=[];

    this.OutboundsForReport.forEach(element=>{
      if(!PalletFolios.includes(element.PalletFolio)){
        PalletFolios.push(element.PalletFolio);
        AmountOfPallets++
      }
    });

    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Outbounds Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["From:",moment(this.StartDateReport.toString()).format("DD/MM/YYYY")],["Through:",moment(this.EndDateReport.toString()).format("DD/MM/YYYY")],["Customer:",this.Customer.FullName],["Amount of Pallets Delivered:",AmountOfPallets]],this.OutboundsForReport,`Outbounds Report From ${moment(this.StartDateReport.toString()).format("DD-MM-YYYY")} Through ${moment(this.EndDateReport.toString()).format("DD-MM-YYYY")}_`+this.Customer.ShortName);
  }
}
