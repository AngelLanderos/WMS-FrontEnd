import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service';
import { ShipmentPlanService } from '../Services/shipment-plan.service';
import { Customer } from '../../customer/Interfaces/customer';
import { User } from '../../shared/Interfaces/user';
import Swal from 'sweetalert2';
import { ShipmentPlan } from '../Interfaces/shipment-plan';
import moment from 'moment';
import { PDFMakeService } from '../../shared/Services/pdfmake.service';
import { Outbound } from '../../outbound/Interfaces/outbound';
import { OutboundService } from '../../outbound/Services/outbound.service';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel';

@Component({
  selector: 'app-shipment-plan-detail',
  standalone: false,
  templateUrl: './shipment-plan-detail.component.html',
  styleUrl: './shipment-plan-detail.component.css',
})
export class ShipmentPlanDetailComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);
  private ShipmentsPlanService = inject(ShipmentPlanService);
  private PDFMakeServices = inject(PDFMakeService);
  private OutboundsService = inject(OutboundService);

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
  ScheduledDeliveryDate:String='';
  ShipmentPlanFolio:String='';
  ShipmentPlanName:String='';

  ShipmentPlanDetails:ShipmentPlan[]=[];

  SelectedShipmentPlanItem:ShipmentPlan={
    ShipmentPlanFolio: "",
    ScheduledDeliveryDate: new Date(),
    DeliveryDate: "",
    ItemCode: 0,
    SKU: 0,
    EAN: "",
    RAN: "",
    PartNumber: "",
    Equivalent: "",
    UnitOfMeasurement: "",
    Description: "",
    SNP: 0,
    Invoice: "",
    Lot: "",
    PackingList: "",
    SerialNumber: "",
    Origin: "",
    Destination: "",
    PurchaseOrder: "",
    CustomerPO:"",
    Quantity: 0,
    Warehouse: "",
    Customer: "",
    UserEmployee_ID: 0,
    Status: "",
    Week: 0,
    Year: 0,
    InspectionFolio: "",
    RelatedInventory: "",
    Location: "",
    ExpirationDate: new Date(),
    ManufatureDate: new Date(),
    Weight: 0,
    WeightUnit: "",
    CustomerReference: "",
    PalletFolio: "",
    PalletNumber: 0,
    UserPalletNumber: "",
    JOB: "",
    CDN: "",
    ShipmentPlanName: "",
    Grade: "",
    Load: "",
    SlitWidth: 0,
    SlitWidthUnit: ""
  }
  SelectedShipmentPlanIndex:number=0;

  NewScheduledDeliveryDate:String='';

  OutboundFolio:String='';
  NewOutbounds:Outbound[]=[];
  Container:String='';

  Filter:any;
  FilterOption:String='1';
  busqueda:any;
  pages:number=1;
  itemsPerPage:number=15;

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxScheduledDeliveryDate = sessionStorage.getItem("ScheduledDeliveryDate");
    this.ScheduledDeliveryDate = AuxScheduledDeliveryDate ? AuxScheduledDeliveryDate : '';

    let AuxShipmentPlanFolio = sessionStorage.getItem("ShipmentPlanFolio");
    this.ShipmentPlanFolio = AuxShipmentPlanFolio ? AuxShipmentPlanFolio : "";

    let AuxShipmentPlanName = sessionStorage.getItem("ShipmentPlanName");
    this.ShipmentPlanName = AuxShipmentPlanName ? AuxShipmentPlanName : "";

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['ShipmentPlan/ShipmentPlanList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        this.OutboundFolio = "O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
        if(this.Customer.ShortName === "UNIPRES"){
          this.GetShipmentPlanDetailsByDay();
        }else{
          this.GetShipmentPlanDetailsByFolio();
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetShipmentPlanDetailsByDay(){
    this.ShipmentsPlanService.GetShipmentPlanDetailsByDay(this.ScheduledDeliveryDate,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Advertencia","No fue posible obtener los detalles de este plan de embarque","warning");
        }else{
          this.ShipmentPlanDetails = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener la información","error");
      }
    })
  }

  GetShipmentPlanDetailsByFolio(){
    this.ShipmentsPlanService.GetShipmentPlanDetailsByFolio(this.Customer.ShortName,this.ShipmentPlanFolio,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Advertencia","No fue posible obtener los detalles de este plan de embarque","warning");
        }else{
          this.ShipmentPlanDetails = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener la información","error");
      }
    })
  }

  SetStatusColor(Status:String):String{
    let BGColor;

    if(this.Customer.ShortName ==="UNIPRES"){
      switch(Status){
        case "Pending":
          BGColor='orange'
          break;
        case "Invoiced":
          BGColor='lightblue'
          break;
        case "Received":
          BGColor='rgb(230,15,130)'
          break;
        case "Packing":
          BGColor='mediumpurple'
          break;
        case "Inspected":
          BGColor='royalblue'
          break;
        case "Closed":
          BGColor='tomato'
          break;
        case "Shipped":
          BGColor='green'
          break;
        default:
          BGColor='orange'
          break;
      }
    }else{
      BGColor = "green";
    }

    return BGColor;

  }

  SetStatusText(Status:String):String{
    let Text;
    switch(Status){
      case "Pending":
        Text='Pendiente'
        break;
      case "Invoiced":
        Text='Facturado'
        break;
      case "Received":
        Text='Recibido'
        break;
      case "Packing":
        Text='Empacado'
        break;
      case "Inspected":
        Text='Inspeccionado'
        break;
      case "Closed":
        Text='Cerrado'
        break;
      case "Shipped":
        Text='Enviado'
        break;
      default:
        Text='Pendiente'
        break;
    }

    return Text;
  }

  FormatingDate(Date:Date):String{
    let Aux:String ='',AuxDate:String[], AuxDay:String[], NewFormatDate:String;
    Aux = Date.toString()
    // console.log(Date.toString());

    AuxDate = Aux.split(/T/);
    AuxDay = AuxDate[0].split(/-/);
    NewFormatDate = AuxDay[2]+"/"+AuxDay[1]+"/"+AuxDay[0];

    return AuxDate[0];
   
  }

  PrintRANESList(){
    this.PDFMakeServices.SetShipmentPlanList(this.ShipmentPlanDetails);
    this.PDFMakeServices.setSizeAndMarginsAndOrientationArray('LETTER',[20,20,20,50],'portrait',this.Customer.ShortName,9,false);

  }

  SelectShipmentPlanItem(Item:ShipmentPlan){
    this.SelectedShipmentPlanIndex=this.ShipmentPlanDetails.indexOf(Item);
    console.log("Item Index: ",this.SelectedShipmentPlanIndex);
    this.SelectedShipmentPlanItem = Item;
    this.NewScheduledDeliveryDate = Item.ScheduledDeliveryDate.toString();
    console.log(this.NewScheduledDeliveryDate);
  }

  ScheduledDeliveryDateChange(NewDate:HTMLInputElement){
    console.log(NewDate.value);

    this.NewScheduledDeliveryDate = NewDate.value;
    this.SelectedShipmentPlanItem.Week = moment(NewDate.value).week();
    this.SelectedShipmentPlanItem.Year = moment(NewDate.value).year();

    console.log("New Date: ",new Date(NewDate.value+"T00:00:00Z"));
    console.log("Week: ",moment(NewDate.value).week(),", Month: ",moment(NewDate.value).month()+1,", Year: ",((moment(NewDate.value).month()+1 === 12 && moment(NewDate.value).week() === 1) ? moment(NewDate.value).year()+1 : moment(NewDate.value).year()));
  }

  UpdateSelectedShipmentPlanItem(){
    let DBItem = this.ShipmentPlanDetails[this.SelectedShipmentPlanIndex];

    if(DBItem.ScheduledDeliveryDate.toString() !== this.NewScheduledDeliveryDate){
      this.ShipmentPlanDetails.splice(this.SelectedShipmentPlanIndex,1);
    }

    this.ShipmentsPlanService.UpdateOneItemInShipmentPlan(DBItem,this.SelectedShipmentPlanItem,this.NewScheduledDeliveryDate,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo el registro de manera satisfactoria","success");
      },error:(err)=>{
        Swal.fire("Error","Algo impide actualizar el registro","error");
      }
    })
  }

  DeliverMaterial(){
    // console.log("Shipment Folio: ",this.ShipmentPlanFolio);

    this.ShipmentPlanDetails.forEach((element)=>{
      // console.log(element.ScheduledDeliveryDate.toString().split(/T/)[0]);
      this.NewOutbounds.push({
        OutboundFolio:this.OutboundFolio,
        ShipmentPlanFolio: element.ShipmentPlanFolio,
        RelatedInventory: element.RelatedInventory,
        OutboundDate:moment().format("YYYY-MM-DD"),
        OutboundName:element.ShipmentPlanName,
        OutboundComment:"",
        Container:(this.Customer.ShortName === "RABBIT" ? element.ShipmentPlanName : this.Container),
        PalletFolio: element.PalletFolio,
        Location: "Shipment",
        ItemCode: element.ItemCode,
        ItemCategorty: "",
        ItemComment:"",
        SKU: element.SKU,
        EAN: element.EAN,
        RAN: element.RAN,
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
        ExpirationDate: (element.ExpirationDate === null ? "" : element.ExpirationDate.toString().split(/T/)[0]),
        ManufatureDate: (element.ManufatureDate === null ? "" : element.ManufatureDate.toString().split(/T/)[0]),
        PurchaseOrder: element.PurchaseOrder,
        CustomerPO:element.CustomerPO,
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
      });
    });

    console.log("Outbounds: ",this.NewOutbounds);
    this.OutboundsService.CreateNewOutbounds(this.NewOutbounds,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se creo el registro de salida de manera exitosa","success");
        this.ShipmentsPlanService.ShipmentPlanStatusUpdate(this.Customer.ShortName,this.ShipmentPlanFolio,this.Token).subscribe({
          next:(resp)=>{
            CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Outbound Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.NewOutbounds,this.NewOutbounds[0].OutboundFolio.valueOf());
            console.log("Shipment Plan Updated");
          },error:(err)=>{
            Swal.fire("Error","Algo impide actualizar el plan de embarque","error");
          }
        });
      },error:(err)=>{
        Swal.fire("Error","Algo impide crear la salida","error");
      }
    })
  }

  GoToShipmentPlanOutbound(){
    sessionStorage.setItem("ShipmentPlanFolio",this.ShipmentPlanFolio.valueOf());
    this.router.navigate(["Outbound/NewShipmentPlanOutbound"]);
  }

}
