import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer';
import { User } from '../../shared/Interfaces/user';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import moment from 'moment';
import { CustomerService } from '../../customer/Services/customer.service';
import Swal from 'sweetalert2';
import { ShipmentPlanService } from '../../shipment-plan/Services/shipment-plan.service';
import { ShipmentPlan } from '../../shipment-plan/Interfaces/shipment-plan';
import { Outbound } from '../Interfaces/outbound';
import { OutboundService } from '../Services/outbound.service';

@Component({
  selector: 'app-new-shipment-plan-outbound',
  standalone: false,
  templateUrl: './new-shipment-plan-outbound.component.html',
  styleUrl: './new-shipment-plan-outbound.component.css',
})
export class NewShipmentPlanOutboundComponent implements OnInit{

  private OutboundsService = inject(OutboundService);
  private ShipmentPlansService = inject(ShipmentPlanService);
  private CustomersService = inject(CustomerService);

  private router = inject(Router);

  busqueda:any;
  pages:number=1;
  itemsPerPage:number=20;

  PaletNumber:number = 1;
  PaletFolioNumber:number = 1;

  NewOutboundForm = new FormGroup({
    OutboundDate: new FormControl(moment().format('YYYY-MM-DD')),
    OutboundFolio: new FormControl(''),
    Container: new FormControl('',Validators.required),
    UnitType: new FormControl('',Validators.required),
    ContainerPlates: new FormControl(''),
    TruckPlates: new FormControl('',Validators.required),
    OutboundComment: new FormControl(''),
    Invoice: new FormControl(''),
    CarrierLine: new FormControl('',Validators.required),
    OperatorName: new FormControl('',Validators.required),
    itemsPerPage: new FormControl(20)
  })

  ShipmentPlanFolio:String='';
  Token:String = '';
  WarehouseName:String='';
  CustomerID:String = '';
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

  ShipmentPlanDetails:ShipmentPlan[]=[];
  NewOutbounds:Outbound[]=[];

  OutboundItem:Outbound = {
    OutboundFolio: "",
    ShipmentPlanFolio: "",
    RelatedInventory: "",
    OutboundDate: "",
    OutboundName: "",
    OutboundComment: "",
    Container: "",
    PalletFolio: "",
    Location: "",
    ItemCode: 0,
    ItemCategorty: "",
    ItemComment: "",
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
    CustomerPO: "",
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
    UnitType: "",
    ContainerPlates: "",
    TruckPlates: "",
    CarrierLine:"",
    OperatorName:"",
    Type: 0
  }

  EndOutboundBand:Boolean=false;
  Comment:String='';

  ngOnInit(): void {

    let AuxShipmenPlanFolio = sessionStorage.getItem("ShipmentPlanFolio");
    this.ShipmentPlanFolio = AuxShipmenPlanFolio ? AuxShipmenPlanFolio : "";

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : "";

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : "";

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxWarehouseName = sessionStorage.getItem("Warehouse");
    this.WarehouseName = AuxWarehouseName ? AuxWarehouseName : "";

    this.GetOneCustomer();
  }

  GoBack(){
    sessionStorage.removeItem("OutboundFolio");
    this.router.navigate(["ShipmentPlan/ShipmentPlanList"]);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        if(this.Customer.ShortName === "MOLITEC"){
          sessionStorage.setItem('OutboundFolio',"O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4))
          this.NewOutboundForm.patchValue({
            OutboundFolio: "O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4)
          });
        }else{
          sessionStorage.setItem('OutboundFolio',"O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
          this.NewOutboundForm.patchValue({
            OutboundFolio: "O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3)
          });
        }
        
        // this.InitialFormValue = this.NewOutboundForm.value;
        this.GetShipmentPlanDetails();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetShipmentPlanDetails(){
    this.ShipmentPlansService.GetShipmentPlanDetailsByFolio(this.Customer.ShortName,this.ShipmentPlanFolio,this.Token).subscribe({
      next:(resp)=>{
        this.ShipmentPlanDetails = resp.data;
        this.SetNewOutbounds();
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

  SetNewOutbounds(){
    this.ShipmentPlanDetails.forEach((element)=>{
      this.NewOutbounds.push({
        OutboundFolio: String(this.NewOutboundForm.value.OutboundFolio),
        ShipmentPlanFolio: element.ShipmentPlanFolio,
        RelatedInventory: element.RelatedInventory,
        OutboundDate:moment().format("YYYY-MM-DD"),
        OutboundName:element.ShipmentPlanName,
        OutboundComment:"",
        Container:"",
        PalletFolio: element.PalletFolio,
        Location: "Shipment",
        ItemCode: element.ItemCode,
        ItemCategorty: "",
        ItemComment:"",
        SKU: element.SKU,
        EAN: element.EAN,
        RAN: (element.RAN === null || element.RAN === undefined ? "N/A" : element.RAN),
        PartNumber: element.PartNumber,
        Equivalent: element.Equivalent,
        UnitOfMeasurement: element.UnitOfMeasurement,
        Description: element.Description,
        SNP:element.SNP,
        PalletNumber: element.PalletNumber,
        UserPalletNumber: element.UserPalletNumber,
        Invoice: element.Invoice,
        Lot: element.Lot,
        PackingList: element.PackingList,
        SerialNumber: element.SerialNumber,
        Origin: element.Origin,
        Destination: element.Destination,
        Weight: element.Weight,
        WeightUnit: element.WeightUnit,
        TareWeight: 0,
        ExpirationDate: (element.ExpirationDate === null ? "N/A" : element.ExpirationDate.toString().split(/T/)[0]),
        ManufatureDate: (element.ManufatureDate === null ? "N/A" : element.ManufatureDate.toString().split(/T/)[0]),
        PurchaseOrder: element.PurchaseOrder,
        CustomerPO: element.CustomerPO,
        Status: "Shipped",
        BoxesQuantity: 0,
        PartsQuantity: 0,
        TotalQuantity: element.Quantity.valueOf(),
        CustomerReference: element.CustomerReference,
        Warehouse: element.Warehouse,
        Customer: element.Customer,
        UserEmployee_ID: this.User.Employee_ID,
        RegistrationDateAndTime: moment().format("YYYY-MM-DDTHH:mm:ss.SSS"),
        IMMEX: false,
        JOB: element.JOB,
        CDN: element.CDN,
        Grade: element.Grade,
        Load: element.Load,
        SlitWidth: element.SlitWidth,
        SlitWidthUnit: element.SlitWidthUnit,
        UnitType:"",
        ContainerPlates:"",
        TruckPlates:"",
        CarrierLine:"",
        OperatorName:"",
        Type:1
      })
    })
  }

  UpdateOutboundItems(){
    this.NewOutbounds.forEach((element)=>{
      element.Container = String(this.NewOutboundForm.value.Container);
      element.UnitType = String(this.NewOutboundForm.value.UnitType).toUpperCase();
      element.ContainerPlates = String(this.NewOutboundForm.value.ContainerPlates) === "" ? "N/A" : String(this.NewOutboundForm.value.ContainerPlates).toUpperCase();
      element.TruckPlates = String(this.NewOutboundForm.value.TruckPlates).toUpperCase();
      element.CarrierLine = String(this.NewOutboundForm.value.CarrierLine).trim().replace(/\s+/g, ' ').toUpperCase();;
      element.OperatorName = String(this.NewOutboundForm.value.OperatorName).trim().replace(/\s+/g, ' ').toUpperCase();
      element.OutboundComment = String(this.NewOutboundForm.value.OutboundComment) === "" ? "N/A" : String(this.NewOutboundForm.value.OutboundComment);
      element.Invoice = String(this.NewOutboundForm.value.Invoice) === "" ? (element.Invoice === "N/A" || element.Invoice === "" ? "N/A" : element.Invoice) : String(this.NewOutboundForm.value.Invoice);
    });

    this.EndOutboundBand=true;

    console.log("Outbounds: ",this.NewOutbounds);
  }

  EndOutbound(){
    this.OutboundsService.CreateNewOutbounds(this.NewOutbounds,this.Token).subscribe({
      next:(resp)=>{
        this.ShipmentPlansService.ShipmentPlanStatusUpdate(this.Customer.ShortName,this.ShipmentPlanFolio,this.Token).subscribe({
          next:(resp)=>{
            Swal.fire("Notificación","Se almaceno correctamete la salida","success");
            this.router.navigate(["Outbound/OutboundList"]);
          },error:(err)=>{
            Swal.fire("Error","El Plan de Embarques no pudo ser actualizado","error");
          }
        })
      },error:(err)=>{
        Swal.fire("Error","Algo impide almacenar la salida","error");
      }
    })
  }

  UpdateOutboundDate(){
    let NewOutboundDate = String(this.NewOutboundForm.value.OutboundDate);

    this.NewOutbounds.forEach((element)=>{
      element.OutboundDate = NewOutboundDate;
    });
  }

  SetOutboundItem(OutboundItem:Outbound){
    this.OutboundItem = OutboundItem;
    this.Comment = this.OutboundItem.ItemComment;
  }

  AddOutboundItemComment(){
    this.OutboundItem.ItemComment = this.Comment;

    console.log("Outbounds: ",this.NewOutbounds);
    this.CleanOutboundItem();
    this.Comment = "";
  }

  DeleteOutboundItemComment(){
    this.OutboundItem.ItemComment = "";

    console.log("Outbounds: ",this.NewOutbounds);
    this.CleanOutboundItem();
    this.Comment = "";
  }

  CleanOutboundItem(){
    this.OutboundItem = {
      OutboundFolio: "",
      ShipmentPlanFolio: "",
      RelatedInventory: "",
      OutboundDate: "",
      OutboundName: "",
      OutboundComment: "",
      Container: "",
      PalletFolio: "",
      Location: "",
      ItemCode: 0,
      ItemCategorty: "",
      ItemComment: "",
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
      CustomerPO: "",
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
      UnitType: "",
      ContainerPlates: "",
      TruckPlates: "",
      CarrierLine:"",
      OperatorName:"",
      Type: 0
    }
  }

  FormatStringDate(Date:string){
    return (Date === "N/A" ? Date : moment(Date).format("DD/MM/YYYY"))
  }

  ChangeItemsPerPage(){
    this.itemsPerPage = Number(this.NewOutboundForm.value.itemsPerPage);
  }
}
