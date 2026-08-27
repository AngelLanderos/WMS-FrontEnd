import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import { User } from '../../shared/Interfaces/user.js';
import { Outbound } from '../Interfaces/outbound.js';
import moment from 'moment';
import { InventoryService } from '../../Inventory/Services/inventory.service.js';
import { Inventory } from '../../Inventory/Interfaces/inventory';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel.js';

@Component({
  selector: 'app-new-outbound',
  standalone: false,
  templateUrl: './new-outbound.component.html',
  styleUrl: './new-outbound.component.css'
})
export class NewOutboundComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private InventorysService = inject(InventoryService);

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

  PerPallet:Boolean = false;
  PerPiece:Boolean = true;
  PerBox:Boolean = true;

  NewOutbounds:Outbound[]=[];
  OneOutboundItem:Outbound={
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

  PalletQR:String='';
  Container:String='';

  OutboundFolio:String='';
  OutboundDate:String='';

  Inventory:Inventory[]=[];
  OutboundForm = new FormGroup({
    Container: new FormControl("",Validators.required),
    QRPallet: new FormControl({value:"",disabled:true})
  })
  OneInventoryItemForm = new FormGroup({
    _id: new FormControl(""),
    Container: new FormControl(""),
    PalletFolio: new FormControl(""),
    PalletNumber: new FormControl(0),
    UserPalletNumber: new FormControl(""),
    ItemCode: new FormControl(0),
    ItemCategory: new FormControl(""),
    SKU: new FormControl(0),
    EAN: new FormControl(""),
    RAN: new FormControl(""),
    PartNumber: new FormControl(""),
    Equivalent: new FormControl(""),
    Description: new FormControl(""),
    SNP: new FormControl(0),
    Invoice: new FormControl(""),
    Lot: new FormControl(""),
    PackingList: new FormControl(""),
    SerialNumber: new FormControl(""),
    Origin: new FormControl(""),
    Destination: new FormControl(""),
    InitWeight: new FormControl(0),
    InitWeightUnit: new FormControl(""),
    FinalWeight: new FormControl(0),
    FinalWeightUnit: new FormControl(""),
    TareWeight: new FormControl(0),
    ExpirationDate: new FormControl(""),
    ManufatureDate: new FormControl(""),
    ExpirationDateAlert: new FormControl(""),
    ItemBlockingByExpiration: new FormControl(""),
    PurchaseOrder: new FormControl(""),
    Stock: new FormControl(0),
    Warehouse: new FormControl(""),
    Customer: new FormControl(""),
    Location: new FormControl(""),
    IMMEX: new FormControl(""),
    JOB: new FormControl(""),
    CDN: new FormControl(""),
    Status: new FormControl(""),
    UnitOfMeasurement: new FormControl(""),
    QuantityForOutbound: new FormControl(0,[Validators.required,Validators.min(1)])
  }) 
  OneInventoryItem:Inventory={
    _id: "",
    InboundDate:"",
    Container: "",
    PalletFolio: "",
    PalletNumber: 0,
    UserPalletNumber: "",
    ItemCode: 0,
    ItemCategory: "",
    SKU: 0,
    EAN: "",
    RAN: "",
    PartNumber: "",
    Equivalent: "",
    Description: "",
    SNP: 0,
    Invoice: "",
    Lot: "",
    PackingList: "",
    SerialNumber: "",
    Origin: "",
    Destination: "",
    InitWeight: 0,
    InitWeightUnit: "",
    FinalWeight: 0,
    FinalWeightUnit: "",
    TareWeight: 0,
    ExpirationDate: new Date(),
    ManufatureDate: new Date(),
    ExpirationDateAlert: new Date(),
    ItemBlockingByExpiration: new Date(),
    PurchaseOrder: "",
    Stock: 0,
    Warehouse: "",
    Customer: "",
    Location: "",
    IMMEX: false,
    IMMEXValidity:new Date(),
    JOB: "",
    CDN: "",
    Status: "",
    UnitOfMeasurement: "",
    Grade:"",
    Load:"",
    SlitWidth:0,
    SlitWidthUnit:"",
    Type:0
  }
  PalletNumber:number=1;

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    this.OutboundDate = moment().format("YYYY-MM-DD");

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Outbound/OutboundList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        sessionStorage.setItem('OutboundFolio',"O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
        this.OutboundFolio = "O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  ValidateContainer(){
    if(this.OutboundForm.value.Container !== ""){
      this.OutboundForm.controls["QRPallet"].enable();
    }else{
      this.OutboundForm.controls["QRPallet"].disable();
    }
  }

  SelecteOneInventoryItem(InventoryItem:Inventory){
    this.OneInventoryItem = InventoryItem;
    this.OneInventoryItemForm.setValue({
      _id: InventoryItem._id.valueOf(),
      Container: InventoryItem.Container.valueOf(),
      PalletFolio: InventoryItem.PalletFolio.valueOf(),
      PalletNumber: (InventoryItem.PalletNumber !== undefined ? InventoryItem.PalletNumber.valueOf() : 1),
      UserPalletNumber: InventoryItem.UserPalletNumber.valueOf(),
      ItemCode: InventoryItem.ItemCode.valueOf(),
      ItemCategory: InventoryItem.ItemCategory.valueOf(),
      SKU: InventoryItem.SKU.valueOf(),
      EAN: InventoryItem.EAN.valueOf(),
      RAN: InventoryItem.RAN.valueOf(),
      PartNumber: InventoryItem.PartNumber.valueOf(),
      Equivalent: (InventoryItem.Equivalent.valueOf() === "" ? "N/A" : InventoryItem.Equivalent.valueOf()),
      Description: InventoryItem.Description.valueOf(),
      SNP: InventoryItem.SNP.valueOf(),
      Invoice: InventoryItem.Invoice.valueOf(),
      Lot: InventoryItem.Lot.valueOf(),
      PackingList: InventoryItem.PackingList.valueOf(),
      SerialNumber: InventoryItem.SerialNumber.valueOf(),
      Origin: InventoryItem.Origin.valueOf(),
      Destination: InventoryItem.Destination.valueOf(),
      InitWeight: InventoryItem.InitWeight.valueOf(),
      InitWeightUnit: InventoryItem.InitWeightUnit.valueOf(),
      FinalWeight: InventoryItem.FinalWeight.valueOf(),
      FinalWeightUnit: InventoryItem.FinalWeightUnit.valueOf(),
      TareWeight: InventoryItem.TareWeight.valueOf(),
      ExpirationDate: this.FormatingStringToDate(String(InventoryItem.ExpirationDate).split(/T/)[0]),
      ManufatureDate: this.FormatingStringToDate(String(InventoryItem.ManufatureDate).split(/T/)[0]),
      ExpirationDateAlert: this.FormatingStringToDate(String(InventoryItem.ExpirationDateAlert).split(/T/)[0]),
      ItemBlockingByExpiration: this.FormatingStringToDate(String(InventoryItem.ItemBlockingByExpiration).split(/T/)[0]),
      PurchaseOrder: InventoryItem.PurchaseOrder.valueOf(),
      Stock: InventoryItem.Stock.valueOf(),
      Warehouse: InventoryItem.Warehouse.valueOf(),
      Customer: InventoryItem.Customer.valueOf(),
      Location: InventoryItem.Location.valueOf(),
      IMMEX: (InventoryItem.IMMEX.valueOf() ? "Activo" : "Inactivo"),
      JOB: InventoryItem.JOB.valueOf(),
      CDN: InventoryItem.CDN.valueOf(),
      Status: InventoryItem.Status.valueOf(),
      UnitOfMeasurement: InventoryItem.UnitOfMeasurement.valueOf(),
      QuantityForOutbound:0
    })
  }

  SelecteOneOutboundItem(OutboundItem:Outbound){
    this.OneOutboundItem = OutboundItem;
  }

  ValidateIfProductExistInOutbounds(){
    let Index:number=-1,Exist:boolean=false;
    for(let i=0;i<this.NewOutbounds.length;i++){
      if(this.NewOutbounds[i].PalletFolio === String(this.OneInventoryItemForm.value.PalletFolio) && this.NewOutbounds[i].ItemCode === Number(this.OneInventoryItemForm.value.ItemCode) && this.NewOutbounds[i].SerialNumber === String(this.OneInventoryItemForm.value.SerialNumber) && this.NewOutbounds[i].Lot === String(this.OneInventoryItemForm.value.Lot) && this.NewOutbounds[i].ExpirationDate === String(this.OneInventoryItemForm.value.ExpirationDate)){
        Exist = true;
        Index = i;
        break;
      }
    }

    return {Index,Exist}
  }

  AddToOutbound(){
    let {Index,Exist}= this.ValidateIfProductExistInOutbounds();
    let InventoryIndex;

    

    if(Exist){
      this.InventorysService.ReserveInventory(String(this.OneInventoryItemForm.value._id),this.NewOutbounds[Index].RelatedInventory,Number(this.OneInventoryItemForm.value.QuantityForOutbound),this.Token).subscribe({
        next:(resp) => {

        },error:(err)=>{
          Swal.fire("Error","No fue posible actualizar el inventario","error");
        }
      });
      Swal.fire({
        title:"Advertencia",
        text:"Existe un registro previo para este producto, Se actualizara la cantidad del registro",
        icon:"warning"
      }).then((result)=>{
        if(result.isConfirmed){
          InventoryIndex = this.Inventory.findIndex(element => (element._id === this.NewOutbounds[Index].RelatedInventory ));
          this.Inventory[InventoryIndex].Stock -= Number(this.OneInventoryItemForm.value.QuantityForOutbound)
          this.NewOutbounds[Index].TotalQuantity += Number(this.OneInventoryItemForm.value.QuantityForOutbound);
        }
      });
    }else{
      this.InventorysService.ReserveInventory(String(this.OneInventoryItemForm.value._id),"",Number(this.OneInventoryItemForm.value.QuantityForOutbound),this.Token).subscribe({
        next:(resp) => {
          this.NewOutbounds.unshift({
            OutboundFolio:this.OutboundFolio,
            OutboundDate:this.OutboundDate,
            OutboundName:"N/A",
            OutboundComment:"",
            ShipmentPlanFolio:"N/A",
            RelatedInventory:resp.data,
            Container:this.Container,
            PalletFolio:String(this.OneInventoryItemForm.value.PalletFolio),
            Location:"Shipment",
            ItemCode: Number(this.OneInventoryItemForm.value.ItemCode),
            ItemCategorty: String(this.OneInventoryItemForm.value.ItemCategory),
            ItemComment:"",
            SKU: Number(this.OneInventoryItemForm.value.SKU),
            EAN: String(this.OneInventoryItemForm.value.EAN),
            RAN: String(this.OneInventoryItemForm.value.RAN),
            PartNumber: String(this.OneInventoryItemForm.value.PartNumber),
            Equivalent: String(this.OneInventoryItemForm.value.Equivalent),
            UnitOfMeasurement: String(this.OneInventoryItemForm.value.UnitOfMeasurement),
            Description: String(this.OneInventoryItemForm.value.Description),
            SNP: Number(this.OneInventoryItemForm.value.SNP),
            PalletNumber: Number(this.OneInventoryItemForm.value.PalletNumber),
            UserPalletNumber: String(this.OneInventoryItemForm.value.UserPalletNumber),
            Invoice: String(this.OneInventoryItemForm.value.Invoice),
            Lot: String(this.OneInventoryItemForm.value.Lot),
            PackingList: String(this.OneInventoryItemForm.value.PackingList),
            SerialNumber: String(this.OneInventoryItemForm.value.SerialNumber),
            Origin: String(this.OneInventoryItemForm.value.Origin),
            Destination: String(this.OneInventoryItemForm.value.Destination),
            Weight: Number(this.OneInventoryItemForm.value.FinalWeight),
            WeightUnit: String(this.OneInventoryItemForm.value.FinalWeightUnit),
            TareWeight: Number(this.OneInventoryItemForm.value.TareWeight),
            ExpirationDate: String(this.OneInventoryItemForm.value.ExpirationDate),
            ManufatureDate: String(this.OneInventoryItemForm.value.ManufatureDate),
            PurchaseOrder: String(this.OneInventoryItemForm.value.PurchaseOrder),
            CustomerPO:"",
            Status:"Special Shipping",
            BoxesQuantity: 0,
            PartsQuantity: 0,
            TotalQuantity: (String(this.OneInventoryItemForm.value.UnitOfMeasurement) === "Pallet" ? 1 : Number(this.OneInventoryItemForm.value.QuantityForOutbound)),
            CustomerReference: "N/A",
            Warehouse: this.Warehouse,
            Customer: this.Customer.ShortName,
            UserEmployee_ID: this.User.Employee_ID,
            RegistrationDateAndTime: moment().subtract({hours:6}).format ("YYYY-MM-DDTHH:mm:ss.SSS"),
            IMMEX: (String(this.OneInventoryItemForm.value.IMMEX) === "Activo" ? true : false),
            JOB: String(this.OneInventoryItemForm.value.JOB),
            CDN: String(this.OneInventoryItemForm.value.CDN),
            Grade:"",
            Load:"",
            SlitWidth:0,
            SlitWidthUnit:"",
            UnitType:"",
            ContainerPlates:"",
            TruckPlates:"",
            CarrierLine:"",
            OperatorName:"",
            Type:1 
          });
        
          InventoryIndex = this.Inventory.findIndex(element => element._id === String(this.OneInventoryItemForm.value._id));
          this.Inventory[InventoryIndex].Stock -= this.NewOutbounds[0].TotalQuantity;
        
          Swal.fire({
            title:"Notificación",
            text:"¿Desea seguir usando el registro de la pallet actual?",
            icon: "question",
            showCancelButton:true,
            cancelButtonText:"No",
            confirmButtonText:"Si"
          }).then((result)=>{
            if(result.isConfirmed){
            
            }else{
              this.Inventory = []
            }
          })
        },error:(err)=>{
          Swal.fire("Error","No fue posible actualizar el inventario","error");
        }
      });
      
    }
  }

  GetInventoryPerPallet(){
    this.PalletQR = String(this.OutboundForm.value.QRPallet);
    this.Container = String(this.OutboundForm.value.Container).toUpperCase();
    this.InventorysService.GetInventoryByPallet(this.Warehouse,this.Customer.ShortName,this.PalletQR,this.Token).subscribe({
      next:(resp)=>{
        this.Inventory = resp.data;
        this.PalletNumber++;
      },error:(err)=>{
        Swal.fire("Error","La pellet que ingreso no cuenta con inventario","error");
      }
    })
    this.OutboundForm.patchValue({
      Container: this.Container.valueOf(),
      QRPallet:""
    });
    this.ValidateContainer();
  }

  FormatingStringToDate(Date:String){
    let AuxDate:String[], NewFormatDate:string
    if(Date === "N/A" || Date === "null"){
      NewFormatDate = "N/A";
    }else{
      AuxDate = Date.split(/-/);
      NewFormatDate = AuxDate[2]+"/"+AuxDate[1]+"/"+AuxDate[0];
    }

    return NewFormatDate;
  }

  EndOutbound(){
    console.log(this.NewOutbounds);
    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Outbound Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.NewOutbounds,this.NewOutbounds[0].OutboundFolio.valueOf());
  }
}
