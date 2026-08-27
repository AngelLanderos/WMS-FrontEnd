import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer';
import { CustomerService } from '../../customer/Services/customer.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InventoryService } from '../../Inventory/Services/inventory.service';
import { Inventory } from '../../Inventory/Interfaces/inventory';
import { PutAwayService } from '../Services/put-away.service';
import { User } from '../../shared/Interfaces/user';
import moment from 'moment';
import { CatalogService } from '../../catalog/Services/catalog.service';
import { Locations } from '../../catalog/Interfaces/catalog';

@Component({
  selector: 'app-put-away-list',
  standalone: false,
  templateUrl: './put-away-list.component.html',
  styleUrl: './put-away-list.component.css',
})
export class PutAwayListComponent implements OnInit{

  private CatalogsService = inject(CatalogService);
  private CustomersService = inject(CustomerService);
  private InventorysService = inject(InventoryService);
  private PutAwaysService = inject(PutAwayService);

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

  FilterOption:String='2';

  busqueda:any;
  Locationsbusqueda:any;
  pages:number=1;
  Locationspages:number=1;
  itemsPerPage:number=15;
  LocationsitemsPerPage:number=15;

  InventoryToPutAway:Inventory[]=[];
  OneInventoryItem:Inventory={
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
  PutAwayFolio:String = "";

  CustomerLocations:Locations[]=[];

  NewLocation:String='';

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
        if(this.Customer.ShortName === "MOLITEC"){
          this.PutAwayFolio = "PA"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4);
        }else{
          this.PutAwayFolio = "PA"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
        }
        this.GetInventoryToPutAway();
        this.GetLocationsByCustomerAndWarehouse();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetLocationsByCustomerAndWarehouse(){
    this.CatalogsService.GetLocationsByCustomerAndWarehouse(this.Customer.ShortName,this.Warehouse,this.Token).subscribe({
      next:(resp)=>{
        this.CustomerLocations = resp.data
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener las ubicaciones","error");
      }
    })
  }

  GetInventoryToPutAway(){
    this.InventorysService.GetInventoryByCustomerInReceipt(this.Customer.ShortName,this.Warehouse,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Notificación","El cliente no tiene inventario para modular","info");
        }else{
          this.InventoryToPutAway = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

  PutAwayAll(){
    Swal.fire({
      title:"Advertencia",
      text:"Esta acción pondra la ubicación " +this.Customer.ShortName+" en todos los registros, desea continuar?",
      icon:"question",
      showCancelButton:true,
      cancelButtonText:"No",
      confirmButtonText:"Si"
    }).then((result)=>{
      if(result.isConfirmed){
        this.InventoryToPutAway.forEach((element)=>{
          element.Location = this.Customer.ShortName;
        });

        this.PutAwaysService.PutAwayAllInventoryInReceiptToBulk(this.InventoryToPutAway,this.User.Employee_ID,this.PutAwayFolio,this.Token).subscribe({
          next:(resp) => {
            Swal.fire("Notificación","El material se modulo de manera correcta","success");
            this.InventoryToPutAway=[];
            this.GetInventoryToPutAway();
          },error:(err) => {
            Swal.fire("Error","Algo impide el procesamiento de la información","error");
          }
        });
      }
    });
  }

  PutAwayToLocation(PutAwayQuantity:HTMLInputElement){
    if(this.OneInventoryItem.Stock < Number(PutAwayQuantity.value)){
      Swal.fire("Error","No puede modular más de la cantidad mostrada en Stock","warning");
      PutAwayQuantity.value = "0";
      return;
    }

    if(this.NewLocation === ''){
      Swal.fire("Error","Selecione una ubicacion de destino","warning");
      return;
    }


    if(this.OneInventoryItem.Stock === Number(PutAwayQuantity.value)){
      this.PutAwaysService.PutAwayAllInventoryItemToLocation(this.OneInventoryItem._id,this.NewLocation,this.User.Employee_ID,this.PutAwayFolio,this.Token).subscribe({
        next:(resp)=>{
          Swal.fire("Notificación","Se actualizo la ubicación del material","success");
          this.InventoryToPutAway = this.InventoryToPutAway.filter(element => element !== this.OneInventoryItem);
          PutAwayQuantity.value = "0";
          this.NewLocation = "";
          this.OneInventoryItem = {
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
    }else if(this.OneInventoryItem.Stock > Number(PutAwayQuantity.value)){
      let NewInventory = structuredClone(this.OneInventoryItem);
      NewInventory.Stock = Number(PutAwayQuantity.value);
      NewInventory.Location = this.NewLocation;
      NewInventory._id = "";

      this.OneInventoryItem.Stock -= Number(PutAwayQuantity.value);

      this.PutAwaysService.PutAwayPartialInventoryItemToLocation(NewInventory,this.OneInventoryItem._id,this.User.Employee_ID,this.PutAwayFolio,this.Token).subscribe({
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

  SetOneInventoryItem(Item:Inventory){
    this.OneInventoryItem = Item;
  }

  SetNewLocation(NewLocation:String){
    this.NewLocation = NewLocation;
  }

}
