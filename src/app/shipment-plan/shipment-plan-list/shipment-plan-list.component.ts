import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service';
import Swal from 'sweetalert2';
import { ShipmentPlanService } from '../Services/shipment-plan.service';
import { ShipmentPlan, ShipmentPlanByDay, ShipmentPlanByFolio, ShipmentPlanInvoiceInfo, ShipmentPlanInvoiceUpdateInfo } from '../Interfaces/shipment-plan';
import { Inbound } from '../../inbounds/Interfaces/inbound';
import { User } from '../../shared/Interfaces/user';
import moment from 'moment';
import { InboundService } from '../../inbounds/Services/inbound.service';

@Component({
  selector: 'app-shipment-plan-list',
  standalone: false,
  templateUrl: './shipment-plan-list.component.html',
  styleUrl: './shipment-plan-list.component.css',
})
export class ShipmentPlanListComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);
  private ShipmentsPlanService = inject(ShipmentPlanService);
  private InboundsService = inject(InboundService);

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
  FilterOption:String='1';
  busqueda:any;
  pages:number[]=[1,1,1,1,1];
  itemsPerPage:number=15;

  ShipingDatesBand:Boolean=false;
  InvoiceValidation:Boolean=true;
  ReceiptValidation:Boolean=true;
  InvoiceUpodate:Boolean=true;

  ShipmentPlan:ShipmentPlanByDay[]=[];
  ShipmentPlanByFolio:ShipmentPlanByFolio[]=[];
  ShipmentPlanDetails:ShipmentPlan[]=[];
  QRReaderResult:ShipmentPlanInvoiceInfo[]=[];
  NewInvoiceResult:ShipmentPlanInvoiceUpdateInfo[]=[];
  BarCodeRANLabelResult:ShipmentPlanInvoiceInfo[]=[];

  OriginalQRValue:String="";
  NewQRValue:String="";
  RANLabelBarCodeValue:String="";

  Inbounds:Inbound[]=[];
  InboundFolio:String = '';

  InventoryFilter:[{}]=[{}];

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

  GoToDetails(ScheduledDeliveryDate:Date,ShipmentFolio:String,ShipmentName:String,Type:Boolean){

    sessionStorage.setItem("ScheduledDeliveryDate",ScheduledDeliveryDate.toString());
    if(Type){
      sessionStorage.setItem("ShipmentPlanFolio",ShipmentFolio.toString());
      sessionStorage.setItem("ShipmentPlanName",ShipmentName.toString());
    }else{
      sessionStorage.setItem("ShipmentPlanFolio","");
      sessionStorage.setItem("ShipmentPlanName","");
    }
    
    this.router.navigate(["ShipmentPlan/ShipmentPlanDetail"]);
  }

  GoToUpdates(ScheduledDeliveryDate:Date){
    sessionStorage.setItem("ScheduledDeliveryDate",ScheduledDeliveryDate.toString())
    this.router.navigate(["ShipmentPlan/ShipmentPlanUpdate"]);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        if(this.Customer.ShortName === "UNIPRES"){
          sessionStorage.setItem('InboundFolio',"I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
          this.InboundFolio = "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
          this.GetShipmentPlanByDayUPM();
          this.GetShipmentPlanDetails();
        }else{
          this.GetShipmentPlanByFolio();
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error");
      }
    })
  }

  GetShipmentPlanByFolio(){
    this.ShipmentsPlanService.GetShipmentPlanByFolio(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
            Swal.fire("Notificación","No hay Planes de Embarque pendientes","info");
        }else{
          this.ShipmentPlanByFolio = resp.data;
          console.log("Shipment Plan By Folio: ",this.ShipmentPlanByFolio);
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error");
      }
    })
  }

  GetShipmentPlanByDayUPM(){
    this.ShipmentsPlanService.GetShipmentPlanByDayUPM(this.Token).subscribe({
      next:(resp)=>{
        this.ShipmentPlan = resp.data;
        console.log("Shipment Plan Dates: ",this.ShipmentPlan);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener la información","error");
      }
    })
  }

  GetShipmentPlanDetails(){
    this.ShipmentsPlanService.GetShipmentPlanDetails(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        this.ShipmentPlanDetails = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener la información","error");
      }
    })
  }

  SwitchBetweenFeatures(){
    switch(this.FilterOption){
      case "1":
        this.ShipingDatesBand=false;
        this.InvoiceValidation=true;
        this.ReceiptValidation=true;
        this.InvoiceUpodate=true;
        break;
      case "2":
        this.ShipingDatesBand=true;
        this.InvoiceValidation=false;
        this.ReceiptValidation=true;
        this.InvoiceUpodate=true;
        break;
      case "3":
        this.ShipingDatesBand=true;
        this.InvoiceValidation=true;
        this.ReceiptValidation=false;
        this.InvoiceUpodate=true;
        break;
      case "4":
        this.ShipingDatesBand=true;
        this.InvoiceValidation=true;
        this.ReceiptValidation=true;
        this.InvoiceUpodate=false;
        break;
      default:
        this.ShipingDatesBand=false;
        this.InvoiceValidation=true;
        this.InvoiceUpodate=true;
        
        break;
    }
    this.GetShipmentPlanByDayUPM();
  }

  ReadQRCodeOnReceiptInvoice(ReceiptInvoiceQR:HTMLInputElement){
    ReceiptInvoiceQR.focus();

    let ExistRanBand = false, SplitAux = this.OriginalQRValue.split(/\s+/), Invoice = "0", Ranes = [];
    console.log(SplitAux);
    Invoice = String(SplitAux[2]);
    for(let i=5;i<SplitAux.length;i+=3){
      Ranes.push(SplitAux[i]);
    }

    this.OriginalQRValue="";

    let QRReaderAuxiliar:ShipmentPlanInvoiceInfo={
      ScheduledDeliveryDate: new Date(),
      RAN: "",
      Invoice: "",
      PartNumber: "",
      Description: "",
      Status: ""
    }

    for(let i=0;i<this.ShipmentPlanDetails.length;i++){
      for(let j=0;j<Ranes.length;j++){
        if(Ranes[j].toUpperCase() === this.ShipmentPlanDetails[i].RAN.toUpperCase() && this.ShipmentPlanDetails[i].Status === "Pending"){
          ExistRanBand=true;
          this.ShipmentPlanDetails[i].Status = "Invoiced";
          this.ShipmentPlanDetails[i].Invoice = Invoice;

          QRReaderAuxiliar.ScheduledDeliveryDate = this.ShipmentPlanDetails[i].ScheduledDeliveryDate;
          QRReaderAuxiliar.RAN = this.ShipmentPlanDetails[i].RAN;
          QRReaderAuxiliar.Invoice = this.ShipmentPlanDetails[i].Invoice;
          QRReaderAuxiliar.PartNumber = this.ShipmentPlanDetails[i].PartNumber;
          QRReaderAuxiliar.Description = this.ShipmentPlanDetails[i].Description;
          QRReaderAuxiliar.Status = this.ShipmentPlanDetails[i].Status;

          this.QRReaderResult.unshift(QRReaderAuxiliar);

          QRReaderAuxiliar = {
            ScheduledDeliveryDate: new Date(),
            RAN: "",
            Invoice: "",
            PartNumber: "",
            Description: "",
            Status: ""
          }
        }
      }
    }

    if(!ExistRanBand){
      Swal.fire("Advertencia","La factura que ingreso no esta dentro del Plan de Embarque, por favor reviselo y actualícelo","warning");
      ExistRanBand=false;
      return;
    }

    Invoice='0';
    this.ShipmentsPlanService.InvoicingShipmentPlan(this.QRReaderResult,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo el Plan de Embarques","success");
      },error:(err)=>{
        Swal.fire("Error","No fue posible actualizar el Plan de Embarques","error");
      }
    })
  }

  ReadBarCodeForRANLabel(BarCodeRANLabel:HTMLInputElement){
    BarCodeRANLabel.focus();

    let ExistRANBand = false;

    console.log(this.RANLabelBarCodeValue);
    let UPM_RAN = this.RANLabelBarCodeValue.toUpperCase().slice(1,8);
    let SANS_RAN = this.RANLabelBarCodeValue.toUpperCase().slice(0,7);
    let RANAux = "";

    if(this.RANLabelBarCodeValue[0]==="S" || this.RANLabelBarCodeValue[0]==="s"){
      RANAux = UPM_RAN;
    }else{
      RANAux = SANS_RAN;
    }

    let BarCodeReaderAuxiliar:ShipmentPlanInvoiceInfo={
      ScheduledDeliveryDate: new Date(),
      RAN: "",
      Invoice: "",
      PartNumber: "",
      Description: "",
      Status: ""
    }

    for(let i=0;i<this.ShipmentPlanDetails.length;i++){
      if(RANAux === this.ShipmentPlanDetails[i].RAN.toUpperCase() && this.ShipmentPlanDetails[i].Status === "Invoiced"){
        ExistRANBand = true;

        this.ShipmentPlanDetails[i].Status = "Received";

        BarCodeReaderAuxiliar.ScheduledDeliveryDate = this.ShipmentPlanDetails[i].ScheduledDeliveryDate;
        BarCodeReaderAuxiliar.RAN = this.ShipmentPlanDetails[i].RAN;
        BarCodeReaderAuxiliar.Invoice = this.ShipmentPlanDetails[i].Invoice;
        BarCodeReaderAuxiliar.PartNumber = this.ShipmentPlanDetails[i].PartNumber;
        BarCodeReaderAuxiliar.Description = this.ShipmentPlanDetails[i].Description;
        BarCodeReaderAuxiliar.Status = "Received";

        this.BarCodeRANLabelResult.push(BarCodeReaderAuxiliar);

        this.Inbounds.push({
          _id:"",
          InboundDate: moment().format("YYYY-MM-DD"),
          InboundFolio: this.InboundFolio,
          ASNFolio:"N/A",
          ShipmentPlanFolio: this.ShipmentPlanDetails[i].ShipmentPlanFolio,
          Container:"N/A",
          PalletFolio:"N/A",
          ItemCode: this.ShipmentPlanDetails[i].ItemCode,
          SKU: this.ShipmentPlanDetails[i].SKU,
          EAN: this.ShipmentPlanDetails[i].EAN,
          RAN: this.ShipmentPlanDetails[i].RAN,
          PartNumber: this.ShipmentPlanDetails[i].PartNumber,
          Equivalent: this.ShipmentPlanDetails[i].Equivalent,
          UnitOfMeasurement: this.ShipmentPlanDetails[i].UnitOfMeasurement,
          Description: this.ShipmentPlanDetails[i].Description,
          SNP: this.ShipmentPlanDetails[i].SNP,
          PalletNumber: (i+1),
          UserPalletNumber: String(i+1),
          Invoice: this.ShipmentPlanDetails[i].Invoice,
          Lot:"N/A",
          PackingList:"N/A",
          SerialNumber:"N/A",
          Origin:"UNIPRES",
          Destination:"ILN",
          InitWeight:0,
          InitWeightUnit:"N/A",
          FinalWeight:0,
          FinalWeightUnit:"N/A",
          TareWeight:0,
          ExpirationDate:"N/A",
          ManufatureDate:"N/A",
          ExpirationDateAlert:0,
          ItemBlockingByExpiration:0,
          PurchaseOrder:"N/A",
          Status:"ACTIVE",
          BoxesQuantity:0,
          PartsQuantity:this.ShipmentPlanDetails[i].SNP,
          TotalQuantity:1,
          InboundComment:this.ShipmentPlanDetails[i].ShipmentPlanFolio,
          ItemComment:"",
          Warehouse:this.Warehouse,
          Customer:"UNIPRES",
          UserEmployee_ID:this.User.Employee_ID,
          RegistrationDateAndTime:moment().subtract({hours:6}).format ("YYYY-MM-DDTHH:mm:ss.SSS"),
          IMMEX:false,
          IMMEXValidity: "N/A",
          JOB:"N/A",
          CDN:"N/A",
          Grade:"",
          Load:"",
          SlitWidth:0,
          SlitWidthUnit:"",
          Type:1
        });

        this.InventoryFilter.unshift({
          ItemCode:this.ShipmentPlanDetails[i].ItemCode,
          SKU: this.ShipmentPlanDetails[i].SKU,
          EAN: this.ShipmentPlanDetails[i].EAN,
          RAN: this.ShipmentPlanDetails[i].RAN,
          PartNumber: this.ShipmentPlanDetails[i].PartNumber,
          Equivalent: this.ShipmentPlanDetails[i].Equivalent,
          Description: this.ShipmentPlanDetails[i].Description,
          SNP: this.ShipmentPlanDetails[i].SNP,
          Invoice: this.ShipmentPlanDetails[i].Invoice,
          Lot: "N/A",
          PackingList:"N/A",
          SerialNumber:"N/A",
          Origin:"UNIPRES",
          Destination:"ILN",
          InitWeight:0,
          InitWeightUnit:"N/A",
          FinalWeight:0,
          FinalWeightUnit:"N/A",
          ExpirationDate:null,
          ManufatureDate:null,
          PurchaseOrder:"N/A",
          Warehouse:this.Warehouse,
          Customer: this.Customer.ShortName,
          PalletFolio: "N/A",
          Location:"UNIPRES",
          IMMEX: false,
          JOB: "N/A",
          CDN: "N/A"
        });

        break;
      }
    }

    if(!ExistRANBand){
      Swal.fire("Advertencia","El ran no existe o no cuenta con una factura asignada","warning");
      ExistRANBand=false;
      this.RANLabelBarCodeValue = "";
    }
    BarCodeRANLabel.value="";
    BarCodeRANLabel.focus();
  }

  SaveReceivedRanes(){
    this.ShipmentsPlanService.ReceivingShipmentPlan(this.BarCodeRANLabelResult,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo el Plan de Embarques","success");
      },error:(err)=>{
        Swal.fire("Error","No fue posible actualizar el Plan de Embarques","error");
      }
    });


    this.InboundsService.CreateNewInbounds(this.Inbounds,this.InventoryFilter,this.Customer.Type,this.Token).subscribe({
      next:(resp)=>{
        this.ShipmentsPlanService.LinkInventoryToShipmentPlan(this.BarCodeRANLabelResult,this.Token).subscribe({
          next:(Resp)=>{
            this.Inbounds=[];
            this.BarCodeRANLabelResult=[];
            Swal.fire("Notificación","Se guardo la entrada de manera satisfactoria","success");
          },error:(err)=>{
            Swal.fire("Error","Algo impide actualizar el Plan de Embarques","error");
          }
        });
      },error:(err)=>{
        if(err.status===422){
          Swal.fire("Error","Ocurrio un error al guardar los registros de entrada en la base de datos","error");
        }else{
          Swal.fire('Error',"Algo impide que se almacene la entrada","error");
        }
      }
    })

  }

  UpdateInvoiceValue(NewInvoice:HTMLInputElement){
    NewInvoice.focus();

    let ExistRanBand = false, SplitAux = this.NewQRValue.split(/\s+/), Invoice = "0", Ranes = [];
    Invoice = String(SplitAux[2]);
    for(let i=5;i<SplitAux.length;i+=3){
      Ranes.push(SplitAux[i]);
    }

    this.NewQRValue="";

    let NewInvoiceAuxiliar:ShipmentPlanInvoiceUpdateInfo={
      ScheduledDeliveryDate: new Date(),
      RAN: "",
      OldInvoice: "",
      NewInvoice: "",
      PartNumber: "",
      Description: "",
      Status: ""
    }

    for(let i=0;i<this.ShipmentPlanDetails.length;i++){
      for(let j=0;j<Ranes.length;j++){
        if(Ranes[j].toUpperCase() === this.ShipmentPlanDetails[i].RAN.toUpperCase() && (this.ShipmentPlanDetails[i].Status !== "Pending" && this.ShipmentPlanDetails[i].Status !== "Shipped")){
          ExistRanBand = true;
          NewInvoiceAuxiliar.OldInvoice = this.ShipmentPlanDetails[i].Invoice;
          this.ShipmentPlanDetails[i].Invoice = Invoice;

          NewInvoiceAuxiliar.ScheduledDeliveryDate = this.ShipmentPlanDetails[i].ScheduledDeliveryDate;
          NewInvoiceAuxiliar.RAN = this.ShipmentPlanDetails[i].RAN;
          NewInvoiceAuxiliar.NewInvoice = this.ShipmentPlanDetails[i].Invoice;
          NewInvoiceAuxiliar.PartNumber = this.ShipmentPlanDetails[i].PartNumber;
          NewInvoiceAuxiliar.Description = this.ShipmentPlanDetails[i].Description;
          NewInvoiceAuxiliar.Status = this.ShipmentPlanDetails[i].Status;

          this.NewInvoiceResult.unshift(NewInvoiceAuxiliar);

          NewInvoiceAuxiliar ={
            ScheduledDeliveryDate: new Date(),
            RAN: "",
            OldInvoice: "",
            NewInvoice: "",
            PartNumber: "",
            Description: "",
            Status: ""
          }
        }
      }
    }

    if(!ExistRanBand){
      Swal.fire("Advertencia","La factura ingresada no tiene ninguna coincidencia con el Plan de Embarque para los ranes modificables","warning");
      ExistRanBand=false;
      return;
    }

    Invoice='0';
    this.ShipmentsPlanService.InvoicingUpdateShipmentPlan(this.NewInvoiceResult,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo el Plan de Embarques","success");
      },error:(err)=>{
        Swal.fire("Error","No fue posible actualizar el Plan de Embarques","error");
      }
    })
  }

  SetStatusColor(Status:String):String{
    let BGColor;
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
}


