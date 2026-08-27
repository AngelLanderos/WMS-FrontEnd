import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service.js';
import { InventoryService } from '../Services/inventory.service.js';
import { Customer } from '../../customer/Interfaces/customer.js';
import Swal from 'sweetalert2';
import { Inventory, InventoryForHovo } from '../Interfaces/inventory.js';
import { User } from '../../shared/Interfaces/user.js';
import { ConversionService } from '../../shared/Services/conversion.service.js';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel.js';
import { pipe } from 'rxjs';
import { ASNForHovo } from '../../receipt-plan/Interfaces/receipt-plan.js';
import moment from 'moment';
import { SpecialReporHOVO } from '../../shared/Interfaces/general-response.js';
import { Locations } from '../../catalog/Interfaces/catalog.js';
import { CatalogService } from '../../catalog/Services/catalog.service.js';
import { PutAwayService } from '../../put-away/Services/put-away.service.js';

@Component({
  selector: 'app-inventory-detail',
  standalone: false,
  templateUrl: './inventory-detail.component.html',
  styleUrl: './inventory-detail.component.css'
})
export class InventoryDetailComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private InventorysService = inject(InventoryService);
  private ConversionsService = inject(ConversionService);
  private CatalogsService = inject(CatalogService);
  private PutAwaysService = inject(PutAwayService);


  private router = inject(Router);

  InventoryID = signal('');

  busqueda:any;
  Locationsbusqueda:any;
  pages:number=1;
  Locationspages:number=1;
  itemsPerPage:number=15;
  LocationsitemsPerPage:number=15;

  Token:String = '';
  CustomerID:String = '';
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
  Warehouse:String = '';

  Inventory:Inventory[]=[];
  InventoryHOVO:SpecialReporHOVO[]=[];

  SelectedItem:Inventory={
    _id: "",
    InboundDate:"",
    PalletFolio:"",
    PalletNumber:0,
    UserPalletNumber:"",
    Container:"",
    ItemCode: 0,
    ItemCategory:"",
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
    TareWeight:0,
    ExpirationDate: new Date(Date.now()),
    ManufatureDate: new Date(Date.now()),
    ExpirationDateAlert: new Date(Date.now()),
    ItemBlockingByExpiration: new Date(Date.now()),
    PurchaseOrder: "",
    Stock: 0,
    Warehouse: "",
    Customer: "",
    Location: "",
    IMMEX: false,
    IMMEXValidity: new Date(),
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

  FilterOption:String='';
  DataValue:String='';

  CustomerLocations:Locations[]=[];
  PutAwayFolio:String = "";

  NewLocation:String='';

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxFilterOption = sessionStorage.getItem("FilterOption");
    this.FilterOption = AuxFilterOption ? AuxFilterOption : '';

    let AuxDataValue = sessionStorage.getItem("DataValue");
    this.DataValue = AuxDataValue ? AuxDataValue : '';
    this.InventoryID.set(this.DataValue.valueOf()!);

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : '';

    console.log("Filter Option: ",this.FilterOption);

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Inventory/InventoryList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        this.GetDetails();
        this.GetLocationsByCustomer();
        // if(this.Customer.ShortName === 'HOVO'){
        //   console.log("HOVO");
        //   this.GetDetailsForHOVO();
        // }else{
        //   console.log("Not HOVO");
        //   this.GetDetails()
        // }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetDetails(){
    let Filter;
    switch(this.FilterOption){
      case '3': //SKU
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,SKU:this.DataValue};
        break;
      case '4': //EAN
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,EAN:this.DataValue};
        break;
      case '5': //PartNumber
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,$or:[{PartNumber:this.DataValue},{Equivalent:this.DataValue}]};
        break;
      case '6': //Invoice
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Invoice:this.DataValue};
        break;
      case '7': //Lot
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Lot:this.DataValue};
        break;
      case '8': //SerialNumber
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,SerialNumber:this.DataValue};
        break;
      case '9': //PackingList
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,PackingList:this.DataValue};
        break;
      case '10': //Origin
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Origin:this.DataValue};
        break;
      case '11': //Destination
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Destination:this.DataValue};
        break;
      case '12': //Description
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Description:this.DataValue};
        break;
      case '13': //Location
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Location:this.DataValue};
        break;
      case '14': //Load
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName,Load:this.DataValue};
        break;
      case '15': //Customer
        Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName};
        break;
    }
    
    this.InventorysService.GetInventoryDetails(Filter,{},1,this.Token).subscribe({
      next:(resp)=>{
        this.Inventory = resp.data;
        console.log("Inventory Details: ",this.Inventory);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los detalles del recibo seleccionado","error");
      }
    });
  }

  GetLocationsByCustomer(){
    this.CatalogsService.GetLocationsByCustomerAndWarehouse(this.Customer.ShortName,this.Warehouse,this.Token).subscribe({
      next:(resp)=>{
        this.CustomerLocations = resp.data
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener las ubicaciones","error");
      }
    })
  }
  
  PutAwayToLocation(PutAwayQuantity:HTMLInputElement){
    if(this.SelectedItem.Stock < Number(PutAwayQuantity.value)){
      Swal.fire("Error","No puede modular más de la cantidad mostrada en Stock","warning");
      PutAwayQuantity.value = "0";
      return;
    }

    if(this.NewLocation === ''){
      Swal.fire("Error","Selecione una ubicacion de destino","warning");
      return;
    }


    if(this.SelectedItem.Stock === Number(PutAwayQuantity.value)){
      this.PutAwaysService.PutAwayAllInventoryItemToLocation(this.SelectedItem._id,this.NewLocation,this.User.Employee_ID,this.PutAwayFolio,this.Token).subscribe({
        next:(resp)=>{
          Swal.fire("Notificación","Se actualizo la ubicación del material","success");
          PutAwayQuantity.value = "0";
          this.NewLocation = "";
          this.SelectedItem = {
            _id: "",
            InboundDate: "",
            PalletFolio: "",
            PalletNumber: 0,
            UserPalletNumber: "",
            Container: "",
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
            IMMEXValidity: new Date(),
            JOB: "",
            CDN: "",
            Status: "",
            UnitOfMeasurement: "",
            Grade: "",
            Load: "",
            SlitWidth: 0,
            SlitWidthUnit: "",
            Type: 0
          }
        },error:(err)=>{
          Swal.fire("Error","Algo impide realizar la modulación","error");  
        }
      })
    }else if(this.SelectedItem.Stock > Number(PutAwayQuantity.value)){
      let NewInventory = structuredClone(this.SelectedItem);
      NewInventory.Stock = Number(PutAwayQuantity.value);
      NewInventory.Location = this.NewLocation;
      NewInventory._id = "";

      this.SelectedItem.Stock -= Number(PutAwayQuantity.value);

      this.PutAwaysService.PutAwayPartialInventoryItemToLocation(NewInventory,this.SelectedItem._id,this.User.Employee_ID,this.PutAwayFolio,this.Token).subscribe({
        next:(resp)=>{
          Swal.fire("Notificación","Se actualizo la ubicación del material","success");
        },error:(err)=>{
          Swal.fire("Error","Algo impide realizar la modulación","error");
        }
      })
    }

    if(this.Customer.ShortName === "MOLITEC"){
      this.PutAwayFolio = "PA"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4);
    }else{
      this.PutAwayFolio = "PA"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
    }
  }  

  GetDetailsForHOVO(){
    this.InventorysService.GetInventoryForHOVO(this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Error","No fue posible obtener los detalles del recibo seleccionado","error");
        }else{
          this.InventoryHOVO = resp.data
          console.log(this.InventoryHOVO);
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los detalles del recibo seleccionado","error");
      }
    })
  }

  ConcatText(Aux:String[]){
    let result = Aux[0];

    for(let i=1;i<Aux.length;i++){
      result+="_"+Aux[i];
    }

    return result;
  }

  SelectInventoryDetails(InventoryItem:Inventory){
    if(this.Customer.ShortName === "MOLITEC"){
      this.PutAwayFolio = "PA"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4);
    }else{
      this.PutAwayFolio = "PA"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
    }
    InventoryItem.FinalWeight = +InventoryItem.FinalWeight.toFixed(2);
    this.SelectedItem = InventoryItem;
    console.log("Inventory id: ",InventoryItem);
  }

  CleanSelectedInventoryItem(){
    this.SelectedItem={
      _id: "",
      InboundDate:"",
      PalletFolio:"",
      PalletNumber:0,
      UserPalletNumber:"",
      Container:"",
      ItemCode: 0,
      ItemCategory:"",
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
      TareWeight:0,
      ExpirationDate: new Date(Date.now()),
      ManufatureDate: new Date(Date.now()),
      ExpirationDateAlert: new Date(Date.now()),
      ItemBlockingByExpiration: new Date(Date.now()),
      PurchaseOrder: "",
      Stock: 0,
      Warehouse: "",
      Customer: "",
      Location: "",
      IMMEX: false,
      IMMEXValidity: new Date(),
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
  }

  FormatingDateToString(Date:Date):string{
    let date;
    date = this.ConversionsService.TranformDateToString(Date);
    // console.log(date);
    return date
  }

  ExportExcel(){
    let CustomerName;
    if(this.Customer.ShortName === "MOLITEC"){
      CustomerName = this.Customer.ShortName.slice(0,4);
    }else{
      CustomerName = this.Customer.ShortName.slice(0,3);
    }

   CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inventory Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.Inventory,`${CustomerName}_${this.InventoryID()}`);
  }

  GetInventoryAging(Date:String){
    let result
    if(Date !== undefined && Date !== null){
      let Today = moment().format("YYYY-MM-DD"),DateAux = Date.split(/T/)[0];
      result = moment(Today).diff(moment(DateAux),'days') + 1 ;
    }else{
      result = "N/A";
    }
    return result;
  }

  InventoryAgingColor(Agign:number | string){
    let color;
    if(typeof Agign === "number"){
      if(Agign >= 0 && Agign < 30){
        color = "#4ADE80";
      }else if(Agign >= 30 && Agign < 60){
        color = "#FACC15";
      }else if(Agign >= 60 && Agign < 90){
        color = "#FB923C";
      }else{
        color = "#DC2626"
      }
    }else{
      color = "#FFFFFF"
    }

    return color;
  }

  SetNewLocation(NewLocation:String){
    this.NewLocation = NewLocation;
  }
}
