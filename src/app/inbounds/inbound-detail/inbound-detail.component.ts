import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import { Inbound, PackagingMaterialsInbound } from '../Interfaces/inbound.js';
import { InboundService } from '../Services/inbound.service.js';
import { User } from '../../shared/Interfaces/user.js';
import { LabelPallet } from '../Interfaces/inbound-pallet-in.js';
import { PDFMakeService } from '../../shared/Services/pdfmake.service.js';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel.js';
import moment from 'moment';
import { ConversionService } from '../../shared/Services/conversion.service.js';

@Component({
  selector: 'app-inbound-detail',
  standalone: false,
  templateUrl: './inbound-detail.component.html',
  styleUrl: './inbound-detail.component.css'
})
export class InboundDetailComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private InboundsService = inject(InboundService);
  private PDFMakeServices = inject(PDFMakeService);
  private ConversionsService = inject(ConversionService);

  private router = inject(Router);

  InboundID = signal('');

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

  Inbounds:Inbound[]=[];
  PackagingMaterialInbounds:PackagingMaterialsInbound[]=[]

  FilterOption:String='';
  DataValue:String='';

  SelectedItem:Inbound={
    _id:"",
    InboundDate: "",
    InboundFolio: "",
    ASNFolio:"",
    ShipmentPlanFolio:"",
    Container: "",
    PalletFolio: "",
    ItemCode: 0, //
    SKU: 0, //
    EAN: "", //
    RAN: "", //
    PartNumber: "", //
    Equivalent: "", //
    UnitOfMeasurement: "",
    Description: "", //
    SNP: 0, //
    PalletNumber: 0,
    UserPalletNumber: "",
    Invoice: "", //
    Lot: "", //
    PackingList: "", //
    SerialNumber: "", //
    Origin: "", //
    Destination: "", //
    InitWeight: 0, //
    InitWeightUnit: "", //
    FinalWeight: 0, //
    FinalWeightUnit: "", //
    TareWeight: 0,
    ExpirationDate: "", //
    ManufatureDate: "", //
    ExpirationDateAlert: 0, //
    ItemBlockingByExpiration: 0, //
    PurchaseOrder: "", //
    Status: "",
    BoxesQuantity: 0, //
    PartsQuantity: 0, //
    TotalQuantity: 0, //
    InboundComment: "",
    ItemComment:"",
    Warehouse: "",
    Customer: "",
    UserEmployee_ID: 0,
    RegistrationDateAndTime: "",
    IMMEX: false, //
    IMMEXValidity:"",
    JOB: "", //
    CDN: "", //
    Grade:"",
    Load:"",
    SlitWidth:0,
    SlitWidthUnit:"",
    Type:0
  }

  EditItem:Inbound={
    _id:"",
    InboundDate: "",
    InboundFolio: "",
    ASNFolio:"",
    ShipmentPlanFolio:"",
    Container: "",
    PalletFolio: "",
    ItemCode: 0, //
    SKU: 0, //
    EAN: "", //
    RAN: "", //
    PartNumber: "", //
    Equivalent: "", //
    UnitOfMeasurement: "",
    Description: "", //
    SNP: 0, //
    PalletNumber: 0,
    UserPalletNumber: "",
    Invoice: "", //
    Lot: "", //
    PackingList: "", //
    SerialNumber: "", //
    Origin: "", //
    Destination: "", //
    InitWeight: 0, //
    InitWeightUnit: "", //
    FinalWeight: 0, //
    FinalWeightUnit: "", //
    TareWeight: 0,
    ExpirationDate: "", //
    ManufatureDate: "", //
    ExpirationDateAlert: 0, //
    ItemBlockingByExpiration: 0, //
    PurchaseOrder: "", //
    Status: "",
    BoxesQuantity: 0, //
    PartsQuantity: 0, //
    TotalQuantity: 0, //
    InboundComment: "",
    ItemComment:"",
    Warehouse: "",
    Customer: "",
    UserEmployee_ID: 0,
    RegistrationDateAndTime: "",
    IMMEX: false, //
    IMMEXValidity:"",
    JOB: "", //
    CDN: "", //
    Grade:"",
    Load:"",
    SlitWidth:0,
    SlitWidthUnit:"",
    Type:0
  }

  Labels:LabelPallet[]=[];
  OneLebel:LabelPallet={
    InboundDate: "",
    PalletFolio: "",
    Container: "",
    PalletNumber: "",
    IMMEX: false,
    Load:"",
    Grade:"",
    Invoice: [],
    PartNumber: [],
    Equivalent:[],
    SerialNumber: [],
    WeightUnit: "",
    NetWeight: 0,
    Tare: 0,
    Origin: "",
    Destination: "",
    Lot: [],
    PackingList: "",
    Description: [],
    ManufactureDate: [],
    ExpirationDate: [],
    PurchaseOrder: [],
    SlitWidth:0,
    SlitWidthUnit:"",
    Total:0
  }

  Type:Number = 0;
  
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
    this.InboundID.set(this.DataValue.valueOf()!)

    let AuxType = sessionStorage.getItem("Type");
    this.Type = AuxType ? Number(AuxType) : 0;

    console.log("Type: ",this.Type);

    this.GetOneCustomer();
  }
  
  GoBack(){
    this.router.navigate(['Inbound/InboundList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;

        switch(this.Type){
          case 1: default:
            this.GetDetails();
            break;
          case 2:
            this.GetPackagingMaterialDetails();
            break;
          case 3:
            break;
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }

  GetDetails(){
    let Filter;
    switch(this.FilterOption){
      case '1': //Date
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,InboundDate:this.DataValue};
        break;
      case '2': //Container
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,InboundFolio:this.DataValue};
        break;
      case '3': //SKU
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,SKU:this.DataValue};
        break;
      case '4': //EAN
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,EAN:this.DataValue};
        break;
      case '5': //PartNumber
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,$or:[{PartNumber:this.DataValue},{Equivalent:this.DataValue}]};
        break;
      case '6': //Invoice
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Invoice:this.DataValue};
        break;
      case '7': //Lot
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Lot:this.DataValue};
        break;
      case '8': //SerialNumber
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,SerialNumber:this.DataValue};
        break;
      case '9': //PackingList
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,PackingList:this.DataValue};
        break;
      case '10': //Origin
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Origin:this.DataValue};
        break;
      case '11': //Destination
        Filter = {Type:1,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Destination:this.DataValue};
        break;
    }

    this.InboundsService.GetInboundsDetails(Filter,this.Token).subscribe({
      next:(resp)=>{
        this.Inbounds = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los detalles del recibo seleccionado","error");
      }
    })
  }

  GetPackagingMaterialDetails(){
    let Filter;

    switch(this.FilterOption){
      case '1'://Date
        Filter = {Type:2,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,InboundDate:this.DataValue}
        break;
      case '2'://Description
        Filter = {Type:2,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Description:this.DataValue}
        break;
      case '3'://Invoice
        Filter = {Type:2,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Invoice:this.DataValue}
        break;
      case '4'://PurchaseOrder
        Filter = {Type:2,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,PurchaseOrder:this.DataValue}
        break;
      case '5'://Status
        Filter = {Type:2,Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Status:this.DataValue}
        break;
    }

    this.InboundsService.GetPackinMaterialInboundsDetails(Filter,this.Token).subscribe({
      next:(resp)=>{
        this.PackagingMaterialInbounds = resp.data;
      },error:(err)=>{

      }
    })
  }

  SelectOneInboundItem(Item:Inbound,Band:String){
    switch(Band){
      default: case "View":
        this.SelectedItem = Item;
        break;
      case "Edit":
        sessionStorage.setItem("ItemToEdit",Item._id.valueOf());
        this.router.navigate(["Inbound/EditInbound"])
        break;
    }
  }

  UpdateItem(){
    console.log("Updated Item: ",this.EditItem);
  }

  ConvertWeights(){
    let Init, Final, Res:number =0;
    if(this.EditItem.InitWeightUnit === "kg"){
      Init = 1;
    }else if(this.EditItem.InitWeightUnit === "lb"){
      Init = 2;
    }else{
      Init = 3;
    }

    console.log("Init Unit: ",this.EditItem.InitWeightUnit);

    if(this.EditItem.FinalWeightUnit === "kg"){
      Final = 1;
    }else if(this.EditItem.FinalWeightUnit === "lb"){
      Final = 2;
    }else{
      Final = 3;
    }

    console.log("Final Unit: ",this.EditItem.FinalWeightUnit);

    switch(String(Init)+String(Final)){
      case "12":
        Res = 1
        break;
      case "13":
        Res = 2
        break;
      case "21":
        Res = 3
        break;
      case "23":
        Res = 4
        break;
      case "32":
        Res = 5
        break;
      case "31":
        Res = 6
        break;
      case "11":
        Res = 7
        break;
      case "22":
        Res = 8
        break;
      case "33":
        Res = 9
        break;
      default:
        break;
    }

    let PFW = this.ConversionsService.MassUnitConverter(Res,Number(this.EditItem.InitWeight));

    let FW = (Number(PFW.toFixed(2)) - Number(this.EditItem.TareWeight))
    
    this.EditItem.FinalWeight = Number(FW.toFixed(2));

  }


  FormatingDate(Date:String):String{
    let Aux:String ='',AuxDate:String,AuxDay:String[], NewDateFormat:String='';
    Aux = Date.toString();
    AuxDate = Aux.split(/T/)[0];
    AuxDay = AuxDate.split(/\-/);
    NewDateFormat = AuxDay[2]+"/"+AuxDay[1]+"/"+AuxDay[0];

    return NewDateFormat;
  }

  CleanSelectedItem(){
    this.SelectedItem={
      _id:"",
      InboundDate: "",
      InboundFolio: "",
      ASNFolio:"",
      ShipmentPlanFolio:"",
      Container: "",
      PalletFolio: "",
      ItemCode: 0, //
      SKU: 0, //
      EAN: "", //
      RAN: "", //
      PartNumber: "", //
      Equivalent: "", //
      UnitOfMeasurement: "",
      Description: "", //
      SNP: 0, //
      PalletNumber: 0,
      UserPalletNumber: "",
      Invoice: "", //
      Lot: "", //
      PackingList: "", //
      SerialNumber: "", //
      Origin: "", //
      Destination: "", //
      InitWeight: 0, //
      InitWeightUnit: "", //
      FinalWeight: 0, //
      FinalWeightUnit: "", //
      TareWeight: 0,
      ExpirationDate: "", //
      ManufatureDate: "", //
      ExpirationDateAlert: 0, //
      ItemBlockingByExpiration: 0, //
      PurchaseOrder: "", //
      Status: "",
      BoxesQuantity: 0, //
      PartsQuantity: 0, //
      TotalQuantity: 0, //
      InboundComment: "",
      ItemComment:"",
      Warehouse: "",
      Customer: "",
      UserEmployee_ID: 0,
      RegistrationDateAndTime: "",
      IMMEX: false, //
      IMMEXValidity:"",
      JOB: "", //
      CDN: "", //
      Grade:"",
      Load:"",
      SlitWidth:0,
      SlitWidthUnit:"",
      Type:0
    }
  }

  SetAllLabels(){
    let Aux:LabelPallet={
      InboundDate:"",
      PalletFolio:"",
      Container:"",
      PalletNumber:"",
      IMMEX:false,
      Load:"",
      Grade:"",
      Invoice:[],
      PartNumber:[],
      Equivalent:[],
      SerialNumber:[],
      WeightUnit:'',
      NetWeight:0,
      Tare:0,
      Origin:"",
      Destination:"",
      Lot:[],
      PackingList:"",
      Description:[],
      ManufactureDate:[],
      ExpirationDate:[],
      PurchaseOrder:[],
      SlitWidth:0,
      SlitWidthUnit:"",
      Total:0
    }

    this.Inbounds.forEach((element)=>{
      console.log(element);
      if(this.Labels.length<1){
        console.log(element.InboundDate);
        Aux.InboundDate = element.InboundDate.split(/T/)[0];
        Aux.PalletFolio = element.PalletFolio;
        Aux.Container = element.Container;
        Aux.PalletNumber = element.UserPalletNumber;
        Aux.Tare = element.TareWeight;
        Aux.WeightUnit = element.FinalWeightUnit;
        Aux.IMMEX = element.IMMEX;
        Aux.Load = element.Load;
        Aux.Grade = element.Grade;
        Aux.SlitWidth = 0;
        Aux.SlitWidthUnit = "";
        Aux.Total = (element.SNP.valueOf() * element.BoxesQuantity.valueOf())+element.PartsQuantity.valueOf();
        (element.Invoice === "N/A" || element.Invoice === "" ? "" : Aux.Invoice.push(element.Invoice));
        (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : Aux.PartNumber.push(element.PartNumber));
        (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : Aux.Equivalent.push(element.Equivalent));
        (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : Aux.SerialNumber.push(element.SerialNumber));
        (element.InitWeight === 0 ? "" : Aux.NetWeight = Number(element.FinalWeight.toFixed(2)));
        (element.Origin === "N/A" || element.Origin === "" ? "" : Aux.Origin = element.Origin);
        (element.Destination === "N/A" || element.Destination === "" ? "" : Aux.Destination = element.Destination);
        (element.Lot === "N/A" || element.Lot === "" ? "" : Aux.Lot.push(element.Lot));
        (element.PackingList === "N/A" || element.PackingList === "" ? "" : Aux.PackingList = element.PackingList);
        (element.Description === "N/A" || element.Description === "" ? "" : Aux.Description.push(element.Description));
        (element.ManufatureDate === null ? "" : Aux.ManufactureDate.push(element.ManufatureDate.split(/T/)[0]));
        (element.ExpirationDate === null ? "" : Aux.ExpirationDate.push(element.ExpirationDate.split(/T/)[0]));
        (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : Aux.PurchaseOrder.push(element.PurchaseOrder));

        this.Labels.push(Aux);
      }else{
        let exist = false;
        for(let i=0;i<this.Labels.length;i++){
          if(this.Labels[i].PalletFolio === element.PalletFolio){
            exist = true;
            (this.Customer.ShortName === "HOVO" ? this.Labels[i].NetWeight += Number(element.FinalWeight.toFixed(2)) : "");
            this.Labels[i].Total += (element.SNP.valueOf() * element.BoxesQuantity.valueOf())+element.PartsQuantity.valueOf();
            (element.Invoice === "N/A" || element.Invoice === "" ? "" : this.Labels[i].Invoice.push(element.Invoice));
            (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : this.Labels[i].PartNumber.push(element.PartNumber));
            (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : this.Labels[i].Equivalent.push(element.Equivalent));
            (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : this.Labels[i].SerialNumber.push(element.SerialNumber));
            (element.Lot === "N/A" || element.Lot === "" ? "" : this.Labels[i].Lot.push(element.Lot));
            (element.Description === "N/A" || element.Description === "" ? "" : this.Labels[i].Description.push(element.Description));
            (element.ManufatureDate === null ? "" : this.Labels[i].ManufactureDate.push(element.ManufatureDate.split(/T/)[0]));
            (element.ExpirationDate === null ? "" : this.Labels[i].ExpirationDate.push(element.ExpirationDate.split(/T/)[0]));
            (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : this.Labels[i].PurchaseOrder.push(element.PurchaseOrder));
            break;
          }
        }

        if(!exist){
          Aux.InboundDate = element.InboundDate.split(/T/)[0];
          Aux.PalletFolio = element.PalletFolio;
          Aux.Container = element.Container;
          Aux.PalletNumber = element.UserPalletNumber;
          Aux.Tare = element.TareWeight;
          Aux.WeightUnit = element.FinalWeightUnit;
          Aux.IMMEX = element.IMMEX;
          Aux.Load = element.Load;
          Aux.Grade = element.Grade;
          Aux.SlitWidth = 0;
          Aux.SlitWidthUnit = "";
          Aux.Total = (element.SNP.valueOf() * element.BoxesQuantity.valueOf())+element.PartsQuantity.valueOf();
          (element.Invoice === "N/A" || element.Invoice === "" ? "" : Aux.Invoice.push(element.Invoice));
          (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : Aux.PartNumber.push(element.PartNumber));
          (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : Aux.Equivalent.push(element.Equivalent));
          (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : Aux.SerialNumber.push(element.SerialNumber));
          (element.InitWeight === 0 ? "" : Aux.NetWeight = Number(element.FinalWeight.toFixed(2)));
          (element.Origin === "N/A" || element.Origin === "" ? "" : Aux.Origin = element.Origin);
          (element.Destination === "N/A" || element.Destination === "" ? "" : Aux.Destination = element.Destination);
          (element.Lot === "N/A" || element.Lot === "" ? "" : Aux.Lot.push(element.Lot));
          (element.PackingList === "N/A" || element.PackingList === "" ? "" : Aux.PackingList = element.PackingList);
          (element.Description === "N/A" || element.Description === "" ? "" : Aux.Description.push(element.Description));
          (element.ManufatureDate === null ? "" : Aux.ManufactureDate.push(element.ManufatureDate.split(/T/)[0]));
          (element.ExpirationDate === null ? "" : Aux.ExpirationDate.push(element.ExpirationDate.split(/T/)[0]));
          (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : Aux.PurchaseOrder.push(element.PurchaseOrder));

          this.Labels.push(Aux)
        }
      }

      Aux={
        InboundDate:"",
        PalletFolio:"",
        Container:"",
        PalletNumber:"",
        IMMEX:false,
        Load:"",
        Grade:"",
        Invoice:[],
        PartNumber:[],
        Equivalent:[],
        SerialNumber:[],
        WeightUnit:'',
        NetWeight:0,
        Tare:0,
        Origin:"",
        Destination:"",
        Lot:[],
        PackingList:"",
        Description:[],
        ManufactureDate:[],
        ExpirationDate:[],
        PurchaseOrder:[],
        SlitWidth:0,
        SlitWidthUnit:"",
        Total:0
      }
    });

    this.PrintLabels(1);
  }

  SetOneLabel(PalletFolio:String){
    let InboundRegistersByPalletFolio = this.Inbounds.filter(Inbound => Inbound.PalletFolio === PalletFolio);
    console.log(InboundRegistersByPalletFolio);
    let Aux:LabelPallet={
      InboundDate:"",
      PalletFolio:"",
      Container:"",
      PalletNumber:"",
      IMMEX:false,
      Load:"",
      Grade:"",
      Invoice:[],
      PartNumber:[],
      Equivalent:[],
      SerialNumber:[],
      WeightUnit:'',
      NetWeight:0,
      Tare:0,
      Origin:"",
      Destination:"",
      Lot:[],
      PackingList:"",
      Description:[],
      ManufactureDate:[],
      ExpirationDate:[],
      PurchaseOrder:[],
      SlitWidth:0,
      SlitWidthUnit:"",
      Total:0
    }

    InboundRegistersByPalletFolio.forEach((element)=>{
      if(this.Labels.length<1){
        console.log("First");
        Aux.InboundDate = element.InboundDate.split(/T/)[0];
        Aux.PalletFolio = element.PalletFolio;
        Aux.Container = element.Container;
        Aux.PalletNumber = element.UserPalletNumber;
        Aux.Tare = element.TareWeight;
        Aux.WeightUnit = element.FinalWeightUnit;
        Aux.IMMEX = element.IMMEX;
        Aux.Load = element.Load;
        Aux.Grade = element.Grade;
        Aux.SlitWidth = 0;
        Aux.SlitWidthUnit = "";
        Aux.Total = (element.SNP.valueOf() * element.BoxesQuantity.valueOf())+element.PartsQuantity.valueOf();
        (element.Invoice === "N/A" || element.Invoice === "" ? "" : Aux.Invoice.push(element.Invoice));
        (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : Aux.PartNumber.push(element.PartNumber));
        (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : Aux.Equivalent.push(element.Equivalent));
        (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : Aux.SerialNumber.push(element.SerialNumber));
        (element.InitWeight === 0 ? "" : Aux.NetWeight = Number(element.FinalWeight.toFixed(2)));
        (element.Origin === "N/A" || element.Origin === "" ? "" : Aux.Origin = element.Origin);
        (element.Destination === "N/A" || element.Destination === "" ? "" : Aux.Destination = element.Destination);
        (element.Lot === "N/A" || element.Lot === "" ? "" : Aux.Lot.push(element.Lot));
        (element.PackingList === "N/A" || element.PackingList === "" ? "" : Aux.PackingList = element.PackingList);
        (element.Description === "N/A" || element.Description === "" ? "" : Aux.Description.push(element.Description));
        (element.ManufatureDate === null ? "" : Aux.ManufactureDate.push(element.ManufatureDate.split(/T/)[0]));
        (element.ExpirationDate === null ? "" : Aux.ExpirationDate.push(element.ExpirationDate.split(/T/)[0]));
        (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : Aux.PurchaseOrder.push(element.PurchaseOrder));

        this.Labels.push(Aux);
      }else{
        let exist = false;
        for(let i=0;i<this.Labels.length;i++){
          if(this.Labels[i].PalletFolio === element.PalletFolio){
            exist = true;
            (this.Customer.ShortName ==="HOVO" ? this.Labels[i].NetWeight += Number(element.FinalWeight.toFixed(2)): "");
            Aux.Total += (element.SNP.valueOf() * element.BoxesQuantity.valueOf())+element.PartsQuantity.valueOf();
            (element.Invoice === "N/A" || element.Invoice === "" ? "" : this.Labels[i].Invoice.push(element.Invoice));
            (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : this.Labels[i].PartNumber.push(element.PartNumber));
            (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : this.Labels[i].Equivalent.push(element.Equivalent));
            (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : this.Labels[i].SerialNumber.push(element.SerialNumber));
            (element.Lot === "N/A" || element.Lot === "" ? "" : this.Labels[i].Lot.push(element.Lot));
            (element.Description === "N/A" || element.Description === "" ? "" : this.Labels[i].Description.push(element.Description));
            (element.ManufatureDate === null ? "" : this.Labels[i].ManufactureDate.push(element.ManufatureDate.split(/T/)[0]));
            (element.ExpirationDate === null ? "" : this.Labels[i].ExpirationDate.push(element.ExpirationDate.split(/T/)[0]));
            (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : this.Labels[i].PurchaseOrder.push(element.PurchaseOrder));
            console.log(Aux);
            break;
          }
        }

        console.log(Aux);

        if(!exist){
          Aux.InboundDate = element.InboundDate.split(/T/)[0];
          Aux.PalletFolio = element.PalletFolio;
          Aux.Container = element.Container;
          Aux.PalletNumber = element.UserPalletNumber;
          Aux.Tare = element.TareWeight;
          Aux.WeightUnit = element.FinalWeightUnit;
          Aux.IMMEX = element.IMMEX;
          Aux.Load = element.Load;
          Aux.Grade = element.Grade;
          Aux.SlitWidth = 0;
          Aux.SlitWidthUnit = "";
          Aux.Total = (element.SNP.valueOf() * element.BoxesQuantity.valueOf())+element.PartsQuantity.valueOf();
          (element.Invoice === "N/A" || element.Invoice === "" ? "" : Aux.Invoice.push(element.Invoice));
          (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : Aux.PartNumber.push(element.PartNumber));
          (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : Aux.Equivalent.push(element.Equivalent));
          (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : Aux.SerialNumber.push(element.SerialNumber));
          (element.InitWeight === 0 ? "" : Aux.NetWeight = Number(element.FinalWeight.toFixed(2)));
          (element.Origin === "N/A" || element.Origin === "" ? "" : Aux.Origin = element.Origin);
          (element.Destination === "N/A" || element.Destination === "" ? "" : Aux.Destination = element.Destination);
          (element.Lot === "N/A" || element.Lot === "" ? "" : Aux.Lot.push(element.Lot));
          (element.PackingList === "N/A" || element.PackingList === "" ? "" : Aux.PackingList = element.PackingList);
          (element.Description === "N/A" || element.Description === "" ? "" : Aux.Description.push(element.Description));
          (element.ManufatureDate === null ? "" : Aux.ManufactureDate.push(element.ManufatureDate.split(/T/)[0]));
          (element.ExpirationDate === null ? "" : Aux.ExpirationDate.push(element.ExpirationDate.split(/T/)[0]));
          (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : Aux.PurchaseOrder.push(element.PurchaseOrder));

          this.Labels.push(Aux)
        }
        console.log(Aux);
      }
      Aux={
        InboundDate:"",
        PalletFolio:"",
        Container:"",
        PalletNumber:"",
        IMMEX:false,
        Load:"",
        Grade:"",
        Invoice:[],
        PartNumber:[],
        Equivalent:[],
        SerialNumber:[],
        WeightUnit:'',
        NetWeight:0,
        Tare:0,
        Origin:"",
        Destination:"",
        Lot:[],
        PackingList:"",
        Description:[],
        ManufactureDate:[],
        ExpirationDate:[],
        PurchaseOrder:[],
        SlitWidth:0,
        SlitWidthUnit:"",
        Total:0
      }
    });

    this.OneLebel = this.Labels[0];

    this.PrintLabels(2);
  }

  PrintLabels(type:number){
    if(type === 1){
      for(let i=0;i<this.Labels.length;i++){
        let AuxDate;
        let AuxInvoice = this.Labels[i].Invoice.filter((item, index) => this.Labels[i].Invoice.indexOf(item) === index);
        let AuxPartes = this.Labels[i].PartNumber.filter((item, index) => this.Labels[i].PartNumber.indexOf(item) === index);
        let AuxEquivalents = this.Labels[i].Equivalent.filter((item, index) => this.Labels[i].Equivalent.indexOf(item) === index);
        let AuxSerial = this.Labels[i].SerialNumber.filter((item, index) => this.Labels[i].SerialNumber.indexOf(item) === index);
        let AuxLot = this.Labels[i].Lot.filter((item, index) => this.Labels[i].Lot.indexOf(item) === index);
        let AuxDescription = this.Labels[i].Description.filter((item, index) => this.Labels[i].Description.indexOf(item) === index);
        let AuxManufactureDate = this.Labels[i].ManufactureDate.filter((item, index) => this.Labels[i].ManufactureDate.indexOf(item) === index);
        let AuxExpirationDate = this.Labels[i].ExpirationDate.filter((item, index) => this.Labels[i].ExpirationDate.indexOf(item) === index);
        let AuxPurchaseOrder = this.Labels[i].PurchaseOrder.filter((item, index) => this.Labels[i].PurchaseOrder.indexOf(item) === index)
        let NetWeightAux = this.Labels[i].NetWeight;
        AuxDate = this.Labels[i].InboundDate.split(/-/);
        this.Labels[i].InboundDate = AuxDate[2]+"-"+AuxDate[1]+"-"+AuxDate[0];
        this.Labels[i].Invoice = AuxInvoice;
        this.Labels[i].PartNumber = AuxPartes;
        this.Labels[i].SerialNumber = AuxSerial;
        this.Labels[i].Lot = AuxLot;
        this.Labels[i].Description = AuxDescription;
        this.Labels[i].ManufactureDate = AuxManufactureDate;
        this.Labels[i].ExpirationDate = AuxExpirationDate;
        this.Labels[i].PurchaseOrder = AuxPurchaseOrder;
        this.Labels[i].Equivalent = AuxEquivalents;
      (this.Customer.ShortName === "HOVO" ? this.Labels[i].NetWeight = Math.round(NetWeightAux) : "")
      }
    }else{
      let AuxDate;
      let AuxInvoice = this.OneLebel.Invoice.filter((item, index) => this.OneLebel.Invoice.indexOf(item) === index);
      let AuxPartes = this.OneLebel.PartNumber.filter((item, index) => this.OneLebel.PartNumber.indexOf(item) === index);
      let AuxEquivalents = this.OneLebel.Equivalent.filter((item, index) => this.OneLebel.Equivalent.indexOf(item) === index);
      let AuxSerial = this.OneLebel.SerialNumber.filter((item, index) => this.OneLebel.SerialNumber.indexOf(item) === index);
      let AuxLot = this.OneLebel.Lot.filter((item, index) => this.OneLebel.Lot.indexOf(item) === index);
      let AuxDescription = this.OneLebel.Description.filter((item, index) => this.OneLebel.Description.indexOf(item) === index);
      let AuxManufactureDate = this.OneLebel.ManufactureDate.filter((item, index) => this.OneLebel.ManufactureDate.indexOf(item) === index);
      let AuxExpirationDate = this.OneLebel.ExpirationDate.filter((item, index) => this.OneLebel.ExpirationDate.indexOf(item) === index);
      let AuxPurchaseOrder = this.OneLebel.PurchaseOrder.filter((item, index) => this.OneLebel.PurchaseOrder.indexOf(item) === index)
      let NetWeightAux = this.OneLebel.NetWeight;
      AuxDate = this.OneLebel.InboundDate.split(/-/);
      this.OneLebel.InboundDate = AuxDate[2]+"-"+AuxDate[1]+"-"+AuxDate[0];
      this.OneLebel.Invoice = AuxInvoice;
      this.OneLebel.PartNumber = AuxPartes;
      this.OneLebel.SerialNumber = AuxSerial;
      this.OneLebel.Lot = AuxLot;
      this.OneLebel.Description = AuxDescription;
      this.OneLebel.ManufactureDate = AuxManufactureDate;
      this.OneLebel.ExpirationDate = AuxExpirationDate;
      this.OneLebel.PurchaseOrder = AuxPurchaseOrder;
      this.OneLebel.Equivalent = AuxEquivalents;
      (this.Customer.ShortName === "HOVO" ? this.OneLebel.NetWeight = Math.round(NetWeightAux) : "")
    }


    type === 1 ? this.PDFMakeServices.SetLabelInfoArray(this.Labels) : this.PDFMakeServices.SetLabelInfo(this.OneLebel);
    
    type === 1 ? this.PDFMakeServices.setSizeAndMarginsAndOrientationArray('LETTER',[20,20],'landscape',this.Customer.ShortName,this.Customer.LabelType.valueOf() === 7 ? 15 : this.Customer.LabelType.valueOf(),false) : this.PDFMakeServices.setSizeAndMarginsAndOrientation('LETTER',[20,20],'landscape',this.Customer.ShortName,this.Customer.LabelType.valueOf());
    this.PDFMakeServices.clearLabel();
    this.Labels=[];
    this.OneLebel={
      InboundDate: "",
      PalletFolio: "",
      Container: "",
      PalletNumber: "",
      IMMEX: false,
      Load:"",
      Grade:"",
      Invoice: [],
      PartNumber: [],
      Equivalent:[],
      SerialNumber: [],
      WeightUnit: "",
      NetWeight: 0,
      Tare: 0,
      Origin: "",
      Destination: "",
      Lot: [],
      PackingList: "",
      Description: [],
      ManufactureDate: [],
      ExpirationDate: [],
      PurchaseOrder: [],
      SlitWidth:0,
      SlitWidthUnit:"",
      Total:0
    }
  }

  ExportExcel(){
    let CustomerName;
    if(this.Customer.ShortName === "MOLITEC"){
      CustomerName = this.Customer.ShortName.slice(0,4);
    }else{
      CustomerName = this.Customer.ShortName.slice(0,3);
    }

    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inbound Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.Inbounds, this.Inbounds[0].InboundFolio.valueOf());
  }

}
