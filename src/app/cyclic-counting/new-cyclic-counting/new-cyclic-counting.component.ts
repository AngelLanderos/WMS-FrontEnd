import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer';
import { User } from '../../shared/Interfaces/user';
import moment from 'moment';
import Swal from 'sweetalert2';
import { CustomerService } from '../../customer/Services/customer.service';
import { CatalogService } from '../../catalog/Services/catalog.service';
import { CatalogItems, Locations } from '../../catalog/Interfaces/catalog';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { InventoryService } from '../../Inventory/Services/inventory.service';
import { Inventory } from '../../Inventory/Interfaces/inventory';
import { CycliclCounting } from '../Interfaces/cyclicl-counting';
import { CreateExcel } from '../../shared/Utilities/exportExcel';

@Component({
  selector: 'app-new-cyclic-counting',
  standalone: false,
  templateUrl: './new-cyclic-counting.component.html',
  styleUrl: './new-cyclic-counting.component.css',
})
export class NewCyclicCountingComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private CatalogsService = inject(CatalogService);
  private InventorysService = inject(InventoryService);
  
  private router = inject(Router);

  Partsbusqueda:any;
  Locationsbusqueda:any;
  pages:number=1;
  Partspages:number=1;
  Locationspages:number=1;
  itemsPerPage:number=20;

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

  PalletInventory:Inventory={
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

  Locations:Locations[]=[];

  CycliclCountingFolio:String='';

  Item:CatalogItems = {
    SKU: 0,
    EAN: "",
    Description: "",
    PartNumber: "",
    Equivalent: "",
    UnitOfMeasurement: "",
    SNP: 0,
    ExpirationDateAlert: 0,
    ItemBlockingByExpiration: 0,
    WeightUnit: "",
    TareWeight: 0,
    ExpirationDate: false,
    ManufactureDate: false,
    IMMEX: false,
    Weight: false,
    Lot: false,
    Invoice: false,
    PurchaseOrder: false,
    PackingList: false,
    SerialNumber: false,
    Origin: false,
    Destination: false,
    RAN: false,
    Repack: false,
    JOB:false,
    CDN:false,
    Status: "",
    Customer: "",
    Code: 0,
    PackagingMaterials: [],
    EmptyEquipment: [],
    Type: 0,
    LotRE: "",
    InvoiceRE: "",
    PurchaseOrderRE: "",
    PackingListRE: "",
    SerialNumberRE: "",
    RANRE: "",
    LotREBand: false,
    InvoiceREBand: false,
    PurchaseOrderREBand: false,
    PackingListREBand: false,
    SerialNumberREBand: false,
    RANREBand: false,
    Category: "",
    Classification: "",
    SlitWidth: 0,
    SlitWidthUnit: "",
    Grade:""
  }

  Items:CatalogItems[]=[];

  VariousItemsBand:Boolean = false;

  NewCyclicCountingForm = new FormGroup({
    CyclicCountingFolio: new FormControl(""),
    CyclicCountingDate: new FormControl(moment().format("YYYY-MM-DD")),
    Location: new FormControl("",Validators.required),
    PartNumber: new FormControl({value:"",disabled:true}),
    PalletFolio: new FormControl({value:"",disabled:true}),
    EAN: new FormControl({value:"",disabled:true}),
    SKU: new FormControl({value: 0, disabled:true}),
    Description: new FormControl({value:"",disabled:true}),
    SNP: new FormControl(0),
    InitWeightUnit: new FormControl({value:'kg', disabled:true}),
    InitWeight: new FormControl({value:0, disabled:true}),
    TareWeight: new FormControl({value:0, disabled:true}),
    FinalWeightUnit: new FormControl({value:'kg', disabled:true}),
    FinalWeight: new FormControl({value:0, disabled:true}),
    Load: new FormControl({value:"",disabled:true}),
    SlitWidth: new FormControl({value:0,disabled:true}),
    SlitWidthUnit: new FormControl({value:"",disabled:true}),
    Grade: new FormControl({value:"",disabled:true}),
    JOB: new FormControl({value:"",disabled:true}),
    CDN: new FormControl({value:"",disabled:true}),
    ManufactureDate: new FormControl({value:'', disabled:true}),
    ExpirationDate: new FormControl({value:'', disabled:true}),
    Lot: new FormControl({value:"",disabled:true}),
    Invoice: new FormControl({value:'', disabled:true}),
    PackingList: new FormControl({value:'', disabled:true}),
    SerialNumber: new FormControl({value:'', disabled:true}),
    Origin: new FormControl({value:'', disabled:true}),
    Destination: new FormControl({value:'', disabled:true}),
    PurchaseOrder: new FormControl({value:'', disabled:true}),
    BoxesQuantity: new FormControl({value:0,disabled:true}),
    PartsQuantity: new FormControl({value:0,disabled:true}),
    TotalQuantity: new FormControl(0,Validators.min(1))
  });

  NewCyclicCounting:CycliclCounting[]=[];

  ngOnInit(): void {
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
    this.router.navigate(['CyclicCounting/CyclicCountingList'])
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        this.GetLocationsByCustomerAndWarehouse();
        if(this.Customer.ShortName === "MOLITEC"){
          sessionStorage.setItem('InboundFolio',"CC"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4))
          this.NewCyclicCountingForm.patchValue({
            CyclicCountingFolio: "CC"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4)
          });
        }else{
          sessionStorage.setItem('InboundFolio',"CC"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
          this.NewCyclicCountingForm.patchValue({
            CyclicCountingFolio: "CC"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3)
          });
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error");
      }
    });
  }

  GetLocationsByCustomerAndWarehouse(){
    this.CatalogsService.GetLocationsByCustomerAndWarehouse(this.Customer.ShortName,this.WarehouseName,this.Token).subscribe({
      next:(resp)=>{
        this.Locations = resp.data
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener las ubicaciones","error");
      }
    });
  }

  ValidateLocationSelection(){
    this.NewCyclicCountingForm.enable();
    // if(String(this.NewCyclicCountingForm.value.Location) !== ""){
    //   this.NewCyclicCountingForm.controls["EAN"].enable();
    //   this.NewCyclicCountingForm.controls["PartNumber"].enable();
    //   this.NewCyclicCountingForm.controls["PalletFolio"].enable();
    // }else{
    //   this.NewCyclicCountingForm.controls["EAN"].disable();
    //   this.NewCyclicCountingForm.controls["PartNumber"].disable();
    //   this.NewCyclicCountingForm.controls["PalletFolio"].disable();
    // }

    // this.NewCyclicCountingForm.controls["EAN"].updateValueAndValidity();
    // this.NewCyclicCountingForm.controls["PartNumber"].updateValueAndValidity();
  }

  GetItemFromCatalogByEAN(){
    if(this.NewCyclicCountingForm.controls["EAN"].disabled || this.NewCyclicCountingForm.value.EAN === ""){
      return;
    }

    this.CatalogsService.GetMaterialsOrProductsCatalogByEAN(this.Customer.ShortName,String(this.NewCyclicCountingForm.value.EAN),this.Token).subscribe({
      next:(resp)=>{
        console.log("Resp:",resp.data);
        if(resp === null){
          Swal.fire("Error","No se encontro ningun Item del Catalogo con el EAN indicado","error");
        }else if(resp.data.length === 1){
          this.Item = resp.data[0];
          this.SetPartNumber(this.Item);
        }else if(resp.data.length > 1){
          Swal.fire("Advertencia","El EAN ingresado arrojo mas de un resultado, seleccione el correcto","warning");
          this.VariousItemsBand=true;
          this.Items = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener un resultado","error");
      }
    })
  }

  GetItemFromCatalogByPartNumber(){

  }

  GetInventoryByPalletFolio(){
    let PalletFolio = String(this.NewCyclicCountingForm.value.PalletFolio);

    let Filter = {Warehouse:this.WarehouseName,Customer:this.Customer.ShortName,PalletFolio:PalletFolio,Stock:{$gt:0}}

    this.InventorysService.GetReservedInventoryByPallet(Filter,this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          this.PalletInventory = resp.data[0];
          this.NewCyclicCountingForm.patchValue({
            PartNumber: this.PalletInventory.PartNumber.valueOf(),
            EAN: this.PalletInventory.EAN.valueOf(),
            SKU: this.PalletInventory.SKU.valueOf(),
            Description: this.PalletInventory.Description.valueOf(),
            SNP: this.PalletInventory.SNP.valueOf(),
            InitWeight: this.PalletInventory.InitWeight.valueOf(),
            InitWeightUnit: this.PalletInventory.InitWeightUnit.valueOf(),
            FinalWeight: this.PalletInventory.FinalWeight.valueOf(),
            FinalWeightUnit: this.PalletInventory.FinalWeightUnit.valueOf(),
            TareWeight: this.PalletInventory.TareWeight.valueOf(),
            Load: this.PalletInventory.Load.valueOf(),
            SlitWidth: (this.PalletInventory.SlitWidth === undefined || this.PalletInventory.SlitWidth === null ? 0 : this.PalletInventory.SlitWidth.valueOf()),
            SlitWidthUnit: (this.PalletInventory.SlitWidthUnit === undefined || this.PalletInventory.SlitWidthUnit === null ? "" : this.PalletInventory.SlitWidthUnit.valueOf()),
            Grade: this.PalletInventory.Grade.valueOf(),
            JOB: this.PalletInventory.JOB.valueOf(),
            CDN: this.PalletInventory.CDN.valueOf(),
            ManufactureDate: (this.PalletInventory.ManufatureDate === null ? null :  this.PalletInventory.ManufatureDate.toString().split(/T/)[0]),
            ExpirationDate: (this.PalletInventory.ExpirationDate === null ? null : this.PalletInventory.ExpirationDate.toString().split(/T/)[0]),
            Lot: this.PalletInventory.Lot.valueOf(),
            Invoice: this.PalletInventory.Invoice.valueOf(),
            PackingList: this.PalletInventory.PackingList.valueOf(),
            SerialNumber: this.PalletInventory.SerialNumber.valueOf(),
            Origin: this.PalletInventory.Origin.valueOf(),
            Destination: this.PalletInventory.Destination.valueOf(),
            PurchaseOrder: this.PalletInventory.PurchaseOrder.valueOf(),
            TotalQuantity: this.PalletInventory.Stock.valueOf()
          })
          console.log(resp.data);
        }else{
          Swal.fire("Error","El folio de pallet no se encuentra en inventario","error");
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la inforamción","error");
        console.error(err);
        
      }
    })
  }

  GetCatalogByCustomer(){
    let Filter = {Customer:this.Customer.ShortName,Type:1,$or:[{Status:"ACTIVE"},{Status:"New Item"}]}
    this.CatalogsService.GetMaterialsOrProductsCatalogByCustomer(Filter,this.Token).subscribe({
      next:(resp)=>{
        this.Items = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener el Catálogo","error");
      }
    })
  }  

  UpdateTotalParts(){
    this.NewCyclicCountingForm.patchValue({
      TotalQuantity: (Number(this.NewCyclicCountingForm.value.BoxesQuantity)*this.Item.SNP.valueOf()) + Number(this.NewCyclicCountingForm.value.PartsQuantity)
    })
  }

  SetLocation(Item:Locations){
    this.NewCyclicCountingForm.patchValue({
      Location:Item.Name.valueOf()
    });

    this.ValidateLocationSelection()
  }

  SetPartNumber(Item:CatalogItems){

    if(Item.SKU){
      this.NewCyclicCountingForm.controls["SKU"].enable();
      this.NewCyclicCountingForm.patchValue({
        SKU:Item.SKU.valueOf()
      })
    }else{
      this.NewCyclicCountingForm.controls["SKU"].disable();
    }

    if(Item.Description !== ""){
      this.NewCyclicCountingForm.controls["Description"].enable();
    }else{
      this.NewCyclicCountingForm.controls["Description"].disable();
    }

    if(Item.EAN !== ""){
      this.NewCyclicCountingForm.controls["EAN"].enable();
      this.NewCyclicCountingForm.patchValue({
        EAN: Item.EAN.valueOf()
      })
    }else{
      this.NewCyclicCountingForm.controls["EAN"].disable();
    }

    if(Item.JOB){
      this.NewCyclicCountingForm.controls["JOB"].enable();
    }else{
      this.NewCyclicCountingForm.controls["JOB"].disable();
    }

    if(Item.CDN){
      this.NewCyclicCountingForm.controls["CDN"].enable();
    }else{
      this.NewCyclicCountingForm.controls["CDN"].disable();
    }

    if(Item.Invoice){
      this.NewCyclicCountingForm.controls["Invoice"].enable();
    }else{
      this.NewCyclicCountingForm.controls["Invoice"].disable();
    }

    if(Item.Lot){
      this.NewCyclicCountingForm.controls["Lot"].enable();
    }else{
      this.NewCyclicCountingForm.controls["Lot"].disable();
    }

    if(Item.PackingList){
      this.NewCyclicCountingForm.controls["PackingList"].enable();
    }else{
      this.NewCyclicCountingForm.controls["PackingList"].disable();
    }

    if(Item.SerialNumber){
      this.NewCyclicCountingForm.controls["SerialNumber"].enable();
    }else{
      this.NewCyclicCountingForm.controls["SerialNumber"].disable();
    }

    if(Item.Origin){
      this.NewCyclicCountingForm.controls["Origin"].enable();
    }else{
      this.NewCyclicCountingForm.controls["Origin"].disable();
    }

    if(Item.Destination){
      this.NewCyclicCountingForm.controls["Destination"].enable();
    }else{
      this.NewCyclicCountingForm.controls["Destination"].disable();
    }

    if(Item.PurchaseOrder){
      this.NewCyclicCountingForm.controls["PurchaseOrder"].enable();
    }else{
      this.NewCyclicCountingForm.controls["PurchaseOrder"].disable();
    }

    if(Item.Weight){
      this.NewCyclicCountingForm.controls["InitWeight"].enable();
      this.NewCyclicCountingForm.controls["InitWeightUnit"].enable();
      this.NewCyclicCountingForm.controls["FinalWeight"].enable();
      this.NewCyclicCountingForm.controls["FinalWeightUnit"].enable();
      Item.TareWeight.valueOf() > 0 ? this.NewCyclicCountingForm.controls["TareWeight"].enable() : "";
      this.NewCyclicCountingForm.patchValue({
        InitWeightUnit: Item.WeightUnit.valueOf(),
        FinalWeightUnit: Item.WeightUnit.valueOf(),
        TareWeight: Item.TareWeight.valueOf()
      })
    }else{
      this.NewCyclicCountingForm.controls["InitWeight"].disable();
      this.NewCyclicCountingForm.controls["InitWeightUnit"].disable();
      this.NewCyclicCountingForm.controls["FinalWeight"].disable();
      this.NewCyclicCountingForm.controls["FinalWeightUnit"].disable();
      this.NewCyclicCountingForm.controls["TareWeight"].disable();
      this.NewCyclicCountingForm.patchValue({
        InitWeightUnit: 'kg',
        FinalWeightUnit: 'kg',
        TareWeight: 0
      })
    }
    
    if(Item.ExpirationDate){
      this.NewCyclicCountingForm.controls["ExpirationDate"].enable();
    }else{
      this.NewCyclicCountingForm.controls["ExpirationDate"].disable();
    }

    if(Item.ManufactureDate){
      this.NewCyclicCountingForm.controls["ManufactureDate"].enable();
    }else{
      this.NewCyclicCountingForm.controls["ManufactureDate"].disable();
    }

    if(Item.UnitOfMeasurement === "Pallet"){
      this.NewCyclicCountingForm.controls["PartsQuantity"].disable();
      this.NewCyclicCountingForm.controls["BoxesQuantity"].disable();
      this.NewCyclicCountingForm.controls["PalletFolio"].enable();
    }else{
      this.NewCyclicCountingForm.controls["PartsQuantity"].enable();
      this.NewCyclicCountingForm.controls["BoxesQuantity"].enable();
    }

    this.NewCyclicCountingForm.controls["PartsQuantity"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["BoxesQuantity"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["Description"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["EAN"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["ExpirationDate"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["ManufactureDate"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["SKU"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["JOB"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["CDN"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["Invoice"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["Lot"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["PackingList"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["SerialNumber"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["Origin"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["Destination"].updateValueAndValidity();
    this.NewCyclicCountingForm.controls["PurchaseOrder"].updateValueAndValidity();

    this.NewCyclicCountingForm.patchValue({
      PartNumber: Item.PartNumber.valueOf(),
      SNP: Item.SNP.valueOf(),
      Description: Item.Description.valueOf()
    })
  }

  AddToCounting(){

    let Result = (this.NewCyclicCountingForm.controls["SerialNumber"].enabled && this.NewCyclicCounting.length>0) ? this.NewCyclicCounting.some(element => element.SerialNumber === String(this.NewCyclicCountingForm.value.SerialNumber)) : false ;

    if(Result){
      Swal.fire("Error","El serial ingresado ya se enceuntra en los registros","error");
      this.NewCyclicCountingForm.reset();
      return;
    }

    this.NewCyclicCounting.push({
      CyclicCountingFolio: String(this.NewCyclicCountingForm.value.CyclicCountingFolio),
      CyclicCountingDate: String(this.NewCyclicCountingForm.value.CyclicCountingDate),
      Location: String(this.NewCyclicCountingForm.value.Location),
      PartNumber: String(this.NewCyclicCountingForm.value.PartNumber),
      PalletFolio: String(this.NewCyclicCountingForm.value.PalletFolio),
      EAN: String(this.NewCyclicCountingForm.value.EAN),
      SKU: Number(this.NewCyclicCountingForm.value.SKU),
      Description: String(this.NewCyclicCountingForm.value.Description),
      SNP: Number(this.NewCyclicCountingForm.value.SNP),
      InitWeightUnit: String(this.NewCyclicCountingForm.value.InitWeightUnit),
      InitWeight: Number(this.NewCyclicCountingForm.value.InitWeight),
      TareWeight: Number(this.NewCyclicCountingForm.value.TareWeight),
      FinalWeightUnit: String(this.NewCyclicCountingForm.value.FinalWeightUnit),
      FinalWeight: Number(this.NewCyclicCountingForm.value.FinalWeight),
      Load: String(this.NewCyclicCountingForm.value.Load),
      SlitWidth: Number(this.NewCyclicCountingForm.value.SlitWidth),
      SlitWidthUnit: String(this.NewCyclicCountingForm.value.SlitWidthUnit),
      Grade: String(this.NewCyclicCountingForm.value.Grade),
      JOB: String(this.NewCyclicCountingForm.value.JOB),
      CDN: String(this.NewCyclicCountingForm.value.CDN),
      ManufactureDate: String(this.NewCyclicCountingForm.value.ManufactureDate),
      ExpirationDate: String(this.NewCyclicCountingForm.value.ExpirationDate),
      Lot: String(this.NewCyclicCountingForm.value.Lot),
      Invoice: String(this.NewCyclicCountingForm.value.Invoice),
      PackingList: String(this.NewCyclicCountingForm.value.PackingList),
      SerialNumber: String(this.NewCyclicCountingForm.value.SerialNumber),
      Origin: String(this.NewCyclicCountingForm.value.Origin),
      Destination: String(this.NewCyclicCountingForm.value.Destination),
      PurchaseOrder: String(this.NewCyclicCountingForm.value.PurchaseOrder),
      BoxesQuantity: Number(this.NewCyclicCountingForm.value.BoxesQuantity),
      PartsQuantity: Number(this.NewCyclicCountingForm.value.PartNumber),
      TotalQuantity: Number(this.NewCyclicCountingForm.value.TotalQuantity)
    })
  }

  EndCyclicCounting(){
    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Cyclic Counting Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.WarehouseName],["Customer:",this.Customer.FullName]],this.NewCyclicCounting,"Conteo Ciclico "+this.Customer.ShortName);
    this.NewCyclicCounting = [];
  }
}
