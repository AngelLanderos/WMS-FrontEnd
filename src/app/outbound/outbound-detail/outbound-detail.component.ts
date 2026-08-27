import { Component, inject, OnInit, signal } from '@angular/core';
import { OutboundService } from '../Services/outbound.service';
import { Customer } from '../../customer/Interfaces/customer';
import { CustomerService } from '../../customer/Services/customer.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { User } from '../../shared/Interfaces/user';
import { Outbound } from '../Interfaces/outbound';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel';
import moment from 'moment';

@Component({
  selector: 'app-outbound-detail',
  standalone: false,
  templateUrl: './outbound-detail.component.html',
  styleUrl: './outbound-detail.component.css'
})
export class OutboundDetailComponent implements OnInit{

  private OutboundsService = inject(OutboundService);
  private CustomersService = inject(CustomerService);

  private router = inject(Router);

  OutboundID = signal(''); 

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

  busqueda:any;
  pages:number = 1;
  itemsPerPage:number=15;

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

  FilterOption:String='';
  DataValue:String='';

  Outbounds:Outbound[]=[];

  SelectedItem:Outbound = {
    OutboundFolio: "",
    ShipmentPlanFolio: "",
    RelatedInventory: "",
    OutboundDate: "",
    OutboundName: "",
    OutboundComment:"",
    Container: "",
    PalletFolio: "",
    Location: "",
    ItemCode: 0,
    ItemCategorty: "",
    ItemComment:"",
    SKU: 0,
    EAN: "",
    RAN: "",
    PartNumber: "",
    Equivalent: "",
    UnitOfMeasurement: "",
    Description: "",
    SNP: 0,
    PalletNumber: 0,
    UserPalletNumber: "",
    Invoice: "",
    Lot: "",
    PackingList: "",
    SerialNumber: "",
    Origin: "",
    Destination: "",
    Weight: 0,
    WeightUnit: "",
    TareWeight: 0,
    ExpirationDate: "",
    ManufatureDate: "",
    PurchaseOrder: "",
    CustomerPO:"",
    Status: "",
    BoxesQuantity: 0,
    PartsQuantity: 0,
    TotalQuantity: 0,
    CustomerReference: "",
    Warehouse: "",
    Customer: "",
    UserEmployee_ID: 0,
    RegistrationDateAndTime: "",
    IMMEX: false,
    JOB: "",
    CDN: "",
    Grade: "",
    Load: "",
    SlitWidth: 0,
    SlitWidthUnit: "",
    UnitType:"",
    ContainerPlates:"",
    TruckPlates:"",
    CarrierLine:"",
    OperatorName:"",
    Type: 0
  }

  EditItem:Outbound = {
    OutboundFolio: "",
    ShipmentPlanFolio: "",
    RelatedInventory: "",
    OutboundDate: "",
    OutboundName: "",
    OutboundComment:"",
    Container: "",
    PalletFolio: "",
    Location: "",
    ItemCode: 0,
    ItemCategorty: "",
    ItemComment:"",
    SKU: 0,
    EAN: "",
    RAN: "",
    PartNumber: "",
    Equivalent: "",
    UnitOfMeasurement: "",
    Description: "",
    SNP: 0,
    PalletNumber: 0,
    UserPalletNumber: "",
    Invoice: "",
    Lot: "",
    PackingList: "",
    SerialNumber: "",
    Origin: "",
    Destination: "",
    Weight: 0,
    WeightUnit: "",
    TareWeight: 0,
    ExpirationDate: "",
    ManufatureDate: "",
    PurchaseOrder: "",
    CustomerPO:"",
    Status: "",
    BoxesQuantity: 0,
    PartsQuantity: 0,
    TotalQuantity: 0,
    CustomerReference: "",
    Warehouse: "",
    Customer: "",
    UserEmployee_ID: 0,
    RegistrationDateAndTime: "",
    IMMEX: false,
    JOB: "",
    CDN: "",
    Grade: "",
    Load: "",
    SlitWidth: 0,
    SlitWidthUnit: "",
    UnitType:"",
    ContainerPlates:"",
    TruckPlates:"",
    CarrierLine:"",
    OperatorName:"",
    Type: 0
  }

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxFilterOption = sessionStorage.getItem("FilterOption");
    this.FilterOption = AuxFilterOption ? AuxFilterOption : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxDataValue = sessionStorage.getItem("DataValue");
    this.DataValue = AuxDataValue ? AuxDataValue : '';
    this.OutboundID.set(this.DataValue.valueOf()!);

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Outbound/OutboundList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        console.log(this.Customer);
        this.GetDetails();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetDetails(){
    let Filter;
    switch(this.FilterOption){
      case '1': //Date
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,OutboundDate:this.DataValue};
        break;
      case '2': //Container
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,OutboundFolio:this.DataValue};
        break;
      case '3': //SKU
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,SKU:this.DataValue};
        break;
      case '4': //EAN
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,EAN:this.DataValue};
        break;
      case '5': //PartNumber
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,$or:[{PartNumber:this.DataValue},{Equivalent:this.DataValue}]};
        break;
      case '6': //Invoice
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Invoice:this.DataValue};
        break;
      case '7': //Lot
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Lot:this.DataValue};
        break;
      case '8': //SerialNumber
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,SerialNumber:this.DataValue};
        break;
      case '9': //PackingList
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,PackingList:this.DataValue};
        break;
      case '10': //Origin
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Origin:this.DataValue};
        break;
      case '11': //Destination
        Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Destination:this.DataValue};
        break;
    }

    this.OutboundsService.GetOutboundsDetails(Filter,this.Token).subscribe({
      next:(resp)=>{
        this.Outbounds = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los detalles de la salida seleccionada","error");
      }
    })
  }
    
  SelectOneOutboundItem(Item:Outbound,Band:String){
    switch(Band){
      default: case "View":
        this.SelectedItem = Item;
        break;
      case "Edit":
        this.EditItem = Item;
        break;
    }
  }

  FormatingDate(Date:String):String{
    let AuxDate:String[], AuxDay:String[], NewFormatDate:String
    console.log(Date);
    if(Date === "N/A"){
      NewFormatDate = "N/A";
    }else{
      AuxDate = Date.split(/T/);
      AuxDay = AuxDate[0].split(/-/);
      NewFormatDate = AuxDay[2]+"/"+AuxDay[1]+"/"+AuxDay[0];
    }
    return NewFormatDate;
  }

  CleanSelectedItem(){
    this.SelectedItem={
      OutboundFolio: "",
      ShipmentPlanFolio:"",
      RelatedInventory:"",
      OutboundDate: "",
      OutboundName: "",
      OutboundComment:"",
      Container: "",
      PalletFolio: "",
      Location: "",
      ItemCode: 0,
      ItemCategorty: "",
      ItemComment:"",
      SKU: 0,
      EAN: "",
      RAN: "",
      PartNumber: "",
      Equivalent: "",
      UnitOfMeasurement: "",
      Description: "",
      SNP: 0,
      PalletNumber: 0,
      UserPalletNumber: "",
      Invoice: "",
      Lot: "",
      PackingList: "",
      SerialNumber: "",
      Origin: "",
      Destination: "",
      Weight: 0,
      WeightUnit: "",
      TareWeight: 0,
      ExpirationDate: "",
      ManufatureDate: "",
      PurchaseOrder: "",
      CustomerPO:"",
      Status: "",
      BoxesQuantity: 0,
      PartsQuantity: 0,
      TotalQuantity: 0,
      CustomerReference: "",
      Warehouse: "",
      Customer: "",
      UserEmployee_ID: 0,
      RegistrationDateAndTime: "",
      IMMEX: false,
      JOB: "",
      CDN: "",
      Grade: "",
      Load: "",
      SlitWidth: 0,
      SlitWidthUnit: "",
      UnitType:"",
      ContainerPlates:"",
      TruckPlates:"",
      CarrierLine:"",
      OperatorName:"",
      Type: 0
    }
  }

  ExportExcel(){
    let CustomerName;
    if(this.Customer.ShortName === "MOLITEC"){
      CustomerName = this.Customer.ShortName.slice(0,4);
    }else{
      CustomerName = this.Customer.ShortName.slice(0,3);
    }

    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Outbound Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.Outbounds,this.Outbounds[0].OutboundFolio.valueOf());
  }
}
