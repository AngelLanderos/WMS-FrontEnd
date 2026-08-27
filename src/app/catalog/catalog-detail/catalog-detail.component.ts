import { Component, inject, OnInit } from '@angular/core';
import { ComunicationService } from '../../shared/Services/comunication.service.js';
import { CatalogService } from '../Services/catalog.service.js';
import { CatalogItems, EmptyEquipment, Locations, Materials } from '../Interfaces/catalog.js';
import { PackingMaterial } from '../Interfaces/catalog';
import { User } from '../../shared/Interfaces/user.js';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel.js';
import moment from 'moment';


@Component({
  selector: 'app-catalog-detail',
  standalone: false,
  templateUrl: './catalog-detail.component.html',
  styleUrl: './catalog-detail.component.css'
})
export class CatalogDetailComponent implements OnInit{


  private ComunicationsService = inject(ComunicationService);
  private CatalogsService = inject(CatalogService);
  private CustomersService = inject(CustomerService);
  private router = inject(Router);

  EditMaterialsOrProductsCatalogItemForm = new FormGroup({
    Code: new FormControl(0),
    SKU: new FormControl(0),
    EAN: new FormControl(""),
    PartNumber: new FormControl(""),
    Equivalent: new FormControl(""),
    Description: new FormControl(""),
    UnitOfMeasurement: new FormControl(""), 
    SNP: new FormControl(0,Validators.required),
    ExpirationDate: new FormControl(false),
    ExpirationDateAlert: new FormControl(0),
    ItemBlockingByExpiration: new FormControl(0),
    ManufactureDate: new FormControl(false),
    Invoice: new FormControl(false),
    Lot: new FormControl(false),
    PackingList: new FormControl(false),
    SerialNumber: new FormControl(false),
    RAN: new FormControl(false),
    Origin: new FormControl(false),
    Destination: new FormControl(false),
    Weight: new FormControl(false),
    UnitWeight: new FormControl(""),
    TareWaight: new FormControl(0),
    PurchaseOrder: new FormControl(false),
    IMMEX: new FormControl(false),
    Repack: new FormControl(false),
    JOB: new FormControl(false),
    CDN: new FormControl(false),
    Status: new  FormControl(""),
    LotRE: new FormControl(''),
    InvoiceRE: new FormControl(''),
    PurchaseOrderRE: new FormControl(''),
    PackingListRE: new FormControl(''),
    SerialNumberRE: new FormControl(''),
    RANRE: new FormControl(''),
    LotREBand: new FormControl(false),
    InvoiceREBand: new FormControl(false),
    PurchaseOrderREBand: new FormControl(false),
    PackingListREBand: new FormControl(false),
    SerialNumberREBand: new FormControl(false),
    RANREBand: new FormControl(false),
    Category: new FormControl("")
  });

  EditPackingMaterialsCatalogItemForm = new  FormGroup({
    Code: new FormControl(0),
    Description: new FormControl(''),
    MaterialType: new FormControl(''),
    UnitCost: new  FormControl(0),
    Currency: new  FormControl(''),
    DeliveryTime: new FormControl(0),
    Status: new FormControl('')
  });

  EditEmptyEquipmentCatalogItemForm = new FormGroup({
    Code: new FormControl(0),
    Description: new FormControl(''),
    Name: new FormControl(''),
    EquipmentType: new FormControl(''),
    Classification: new FormControl(''),
    Status: new FormControl('')
  });

  EditLocationForm = new FormGroup({
    Name: new FormControl(""),
    Type: new FormControl(""),
    Max: new FormControl(0),
    Min: new FormControl(0),
    MaxBand: new FormControl(false),
    MinBand: new FormControl(false),
    Zone: new FormControl(""),
    Category: new FormControl("")
  })

  PackingMaterial:Materials[]=[];
  EmptyEquipment:Materials[]=[];

  MaterialsOrProductsSectionBand:Boolean=false;
  PackingMaterialSectionBand:Boolean=false;
  EmptyEquipmentSectionBand:Boolean=false;
  LocationsSectionBand:Boolean=false;

  IsRepackedItem:Boolean=true;

  EmptyEquipmnetDetails:EmptyEquipment[]=[];
  PackingMaterialDetail:PackingMaterial[]=[];
  MaterialsOrProductsDetails:CatalogItems[]=[];
  LocationsDetails:Locations[]=[];

  MaterialsOrProductsUpdatedItem:CatalogItems={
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

  PackingMaterialUpdatedItem:PackingMaterial={
    Description: "",
    MaterialType: "",
    UnitCost: 0,
    Currency: '',
    DeliveryTime: 0,
    Customer: "",
    Type: 0,
    Code: 0,
    Status: ""
  }

  EmptyEquipmentUpdatedItem:EmptyEquipment={
    Description: "",
    Name: "",
    EquipmentType: "",
    Code: 0,
    Classification: "",
    Customer: "",
    Type: 0,
    Status: ""
  }

  SelectedItemMaterialsOrProductos:CatalogItems={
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

  SelectedItemPackingMaterial:PackingMaterial={
    Description: "",
    MaterialType: "",
    UnitCost: 0,
    Currency: '',
    DeliveryTime: 0,
    Customer: "",
    Type: 0,
    Code: 0,
    Status: ""
  }

  SelectedItemEmptyEquipment:EmptyEquipment={
    Description: "",
    Name: "",
    EquipmentType: "",
    Code: 0,
    Classification: "",
    Customer: "",
    Type: 0,
    Status: ""
  }

  SelectedLocation:Locations={
    Name: "",
    Type: "",
    Min: 0,
    Max: 0,
    MinBand: false,
    MaxBand: false,
    Customer: "",
    Warehouse: "",
    Zone: "",
    Category:""
  }

  CatalogType:Number=0;
  Token:String='';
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

  CustomerID:String='';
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
  Warehouse:String='';

  ItemsPerPage:number=15;
  pages:number[]=[1,1,1,1];
  busqueda:any;

  ngOnInit(): void {

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : "";

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxCustomerID = sessionStorage.getItem('Customer');
    this.CustomerID = AuxCustomerID ? AuxCustomerID : "";

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : "";

    this.CatalogType = this.ComunicationsService.GetCatalogType();

    if(this.CatalogType === 0){
      let AuxCatalogType = sessionStorage.getItem("CatalogType");
      this.CatalogType = AuxCatalogType ? Number(AuxCatalogType) : 0
    }

    this.GetOneCustomer();

  }

  GoBack(){
    this.router.navigate(['Catalog/CatalogList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        this.GetDetails(resp.data.ShortName);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }

  GetDetails(Name:String){
    switch(this.CatalogType){
      case 1:
        this.MaterialsOrProductsSectionBand = true;
        this.PackingMaterialSectionBand = false;
        this.EmptyEquipmentSectionBand = false;
        this.LocationsSectionBand = false;
        let Filter = {Customer:this.Customer.ShortName,Type:1}
        this.CatalogsService.GetMaterialsOrProductsCatalogByCustomer(Filter,this.Token).subscribe({
          next:(resp)=>{
            if(resp===null){
              Swal.fire("Advertencia","El Cliente no cuenta con items para esta categoria de catálogo","warning");
            }else if(resp.status===200){
              this.MaterialsOrProductsDetails = resp.data;
              console.log(this.MaterialsOrProductsDetails);
            }
          },error:(err)=>{
            Swal.fire("Error","No fue posible obtener los detalles del catálogo","error");
          }
        });

        this.CatalogsService.GetSimplifiedCustomerCatalog(Filter,this.Token).subscribe({
          next:(resp)=>{
            if(resp===null){
              Swal.fire("Advertencia","El Cliente no cuenta con items para esta categoria de catálogo","warning");
            }else if(resp.status===200){
              // this.MaterialsOrProductsDetails = resp.data;
              console.log(resp.data);
            }
          },error:(err)=>{
            Swal.fire("Error","No fue posible obtener los detalles del catálogo","error");
          }
        });
        break;
      case 2:
        this.MaterialsOrProductsSectionBand = false;
        this.PackingMaterialSectionBand = true;
        this.EmptyEquipmentSectionBand = false;
        this.LocationsSectionBand = false;
        this.CatalogsService.GetPackingMaterialsCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
          next:(resp)=>{
            if(resp===null){
              Swal.fire("Advertencia","El Cliente no cuenta con items para esta categoria de catálogo","warning");
            }else if(resp.status===200){
              this.PackingMaterialDetail = resp.data;
            }
          },error:(err)=>{
            Swal.fire("Error","No fue posible obtener los detalles del catálogo","error");
          }
        })
        break;
      case 3:
        this.MaterialsOrProductsSectionBand = false;
        this.PackingMaterialSectionBand = false;
        this.EmptyEquipmentSectionBand = true;
        this.LocationsSectionBand = false;
        this.CatalogsService.GetEmptyEquipmentCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
          next:(resp)=>{
            if(resp===null){
              Swal.fire("Advertencia","El Cliente no cuenta con items para esta categoria de catálogo","warning");
            }else if(resp.status===200){
              this.EmptyEquipmnetDetails = resp.data;
            }
          },error:(err)=>{
            Swal.fire("Error","No fue posible obtener los detalles del catálogo","error");
          }
        })
        break;
      case 4:
        this.MaterialsOrProductsSectionBand = false;
        this.PackingMaterialSectionBand = false;
        this.EmptyEquipmentSectionBand = false;
        this.LocationsSectionBand = true;

        this.CatalogsService.GetLocationsByCustomerAndWarehouse(this.Customer.ShortName,this.Warehouse,this.Token).subscribe({
          next:(resp)=>{
            if(resp===null){
              Swal.fire("Advertencia","El Cliente no cuenta con items para esta categoria de catálogo","warning");
            }else if(resp.status===200){
              this.LocationsDetails = resp.data;
            }
          },error:(err)=>{
            Swal.fire("Error","No fue posible obtener los detalles del catálogo","error");
          }
        })
        break;
      default:
        this.MaterialsOrProductsSectionBand = false;
        this.PackingMaterialSectionBand = false;
        this.EmptyEquipmentSectionBand = false;

        Swal.fire("Error","No se pudo determinar la categoria del catálogo que busca","error")
        break;
    }
  }

  SelectItemMaterialsOrProductsForDetails(Item:CatalogItems){
    this.CleanMaterialOrProductObject();
    this.SelectedItemMaterialsOrProductos = Item;
    this.PackingMaterial = this.SelectedItemMaterialsOrProductos.PackagingMaterials;
    this.EmptyEquipment = this.SelectedItemMaterialsOrProductos.EmptyEquipment;
  }

  SelectItemMaterialsOrProductsForEdit(Item:CatalogItems){
    this.CleanMaterialOrProductObject();
    this.SelectedItemMaterialsOrProductos = Item;
    this.EditMaterialsOrProductsCatalogItemForm.setValue({
      Code: Number(Item.Code),
      SKU: Number(Item.SKU),
      EAN: String(Item.EAN),
      PartNumber: String(Item.PartNumber),
      Equivalent: String(Item.Equivalent),
      Description: String(Item.Description),
      UnitOfMeasurement: String(Item.UnitOfMeasurement),
      SNP: Number(Item.SNP),
      ExpirationDate: Boolean(Item.ExpirationDate),
      ExpirationDateAlert: Number(Item.ExpirationDateAlert),
      ItemBlockingByExpiration: Number(Item.ItemBlockingByExpiration),
      ManufactureDate: Boolean(Item.ManufactureDate),
      Invoice: Boolean(Item.Invoice),
      Lot: Boolean(Item.Lot),
      PackingList: Boolean(Item.PackingList),
      SerialNumber: Boolean(Item.SerialNumber),
      RAN: Boolean(Item.RAN),
      Origin:Boolean(Item.Origin),
      Destination: Boolean(Item.Destination),
      Weight: Boolean(Item.Weight),
      UnitWeight: String(Item.WeightUnit),
      TareWaight: Number(Item.TareWeight),
      PurchaseOrder: Boolean(Item.PurchaseOrder),
      IMMEX: Boolean(Item.IMMEX),
      Repack: Boolean(Item.Repack),
      JOB:Boolean(Item.JOB),
      CDN: Boolean(Item.CDN),
      Status: String(Item.Status),
      LotRE: String(Item.LotRE),
      InvoiceRE: String(Item.InvoiceRE),
      PurchaseOrderRE: String(Item.PurchaseOrderRE),
      PackingListRE: String(Item.PackingListRE),
      SerialNumberRE: String(Item.SerialNumberRE),
      RANRE: String(Item.RANRE),
      LotREBand: Boolean(Item.LotREBand),
      InvoiceREBand: Boolean(Item.InvoiceREBand),
      PurchaseOrderREBand: Boolean(Item.PurchaseOrderREBand),
      PackingListREBand: Boolean(Item.PackingListREBand),
      SerialNumberREBand: Boolean(Item.SerialNumberREBand),
      RANREBand: Boolean(Item.RANREBand),
      Category: String(Item.Category)
    });

    this.IsRepackedItem = Boolean(Item.Repack);

    this.ValidateLotRegularExpressionViability();
    this.ValidateInvoiceRegularExpressionViability();
    this.ValidatePurchaseOrderRegularExpressionViability();
    this.ValidatePackingListRegularExpressionViability();
    this.ValidateSerialNumberRegularExpressionViability();
    this.ValidateRANRegularExpressionViability();

    this.ValidateWeightViability();
    this.ValidateExpirationDateViability();

    this.GetPackingMaterialsCatalog();
    this.GetEmptyEquipmentCatalog();
  }

  SelectItemPackingMaterial(Item:PackingMaterial){
    this.SelectedItemPackingMaterial = Item;

    this.EditPackingMaterialsCatalogItemForm.setValue({
      Code: Item.Code.valueOf(),
      Description: Item.Description.valueOf(),
      MaterialType: Item.MaterialType.valueOf(),
      UnitCost: Item.UnitCost.valueOf(),
      Currency: Item.Currency.valueOf(),
      DeliveryTime: Item.DeliveryTime.valueOf(),
      Status: Item.Status.valueOf()
    });
  }

  SelectItemEmptyEquipment(Item:EmptyEquipment){
    this.SelectedItemEmptyEquipment = Item;

    this.EditEmptyEquipmentCatalogItemForm.setValue({
      Code: Number(Item.Code),
      Description: String(Item.Description),
      Name: String(Item.Name),
      EquipmentType: String(Item.EquipmentType),
      Classification: String(Item.Classification),
      Status: String(Item.Status)
    });
  }

  SelectLocation(Location:Locations){
    console.log(Location);
    this.SelectedLocation = Location;

    this.EditLocationForm.setValue({
      Name: String(Location.Name),
      Type: String(Location.Type),
      Max: Number(Location.Max),
      Min: Number(Location.Min),
      MaxBand: Boolean(Location.MaxBand),
      MinBand: Boolean(Location.MinBand),
      Zone: String(Location.Zone),
      Category: String(Location.Category)
    });

    if(Location.Max){
      this.EditLocationForm.controls["Max"].enable();
      this.EditLocationForm.controls["Max"].addValidators(Validators.min(1));
      this.EditLocationForm.controls["Max"].updateValueAndValidity();
    }else{
      this.EditLocationForm.controls["Max"].disable();
      this.EditLocationForm.controls["Max"].clearValidators()
      this.EditLocationForm.controls["Max"].updateValueAndValidity();
    }

    if(Location.Min){
      this.EditLocationForm.controls["Min"].enable();
      this.EditLocationForm.controls["Min"].addValidators(Validators.min(0));
      this.EditLocationForm.controls["Min"].updateValueAndValidity();
    }else{
      this.EditLocationForm.controls["Min"].disable();
      this.EditLocationForm.controls["Min"].clearValidators();
      this.EditLocationForm.controls["Min"].updateValueAndValidity();
    }
  }

  ValidateExpirationDateViability(){
    console.log("Expiration Date: ",Boolean(this.EditMaterialsOrProductsCatalogItemForm.value.ExpirationDate));
    if(String(this.EditMaterialsOrProductsCatalogItemForm.value.ExpirationDate) === "true"){
      this.EditMaterialsOrProductsCatalogItemForm.controls["ExpirationDateAlert"].enable();
      this.EditMaterialsOrProductsCatalogItemForm.controls["ItemBlockingByExpiration"].enable();
    }else{
      this.EditMaterialsOrProductsCatalogItemForm.controls["ExpirationDateAlert"].disable();
      this.EditMaterialsOrProductsCatalogItemForm.controls["ItemBlockingByExpiration"].disable();
    }
  }

  ValidateWeightViability(){
    console.log("Weight",Boolean(this.EditMaterialsOrProductsCatalogItemForm.value.Weight)); 
    if(String(this.EditMaterialsOrProductsCatalogItemForm.value.Weight) === "true"){
      this.EditMaterialsOrProductsCatalogItemForm.controls["UnitWeight"].enable();
      this.EditMaterialsOrProductsCatalogItemForm.controls["TareWaight"].enable();
      // this.EditMaterialsOrProductsCatalogItemForm.patchValue({
      //   Weight:false
      // })
    }else{
      console.log("false");
      this.EditMaterialsOrProductsCatalogItemForm.controls["UnitWeight"].disable();
      this.EditMaterialsOrProductsCatalogItemForm.controls["TareWaight"].disable();
      // this.EditMaterialsOrProductsCatalogItemForm.patchValue({
      //   Weight:true
      // })
    }


  }

  ValidateLotRegularExpressionViability(){
    if(Boolean(this.EditMaterialsOrProductsCatalogItemForm.value.LotREBand)){
      this.EditMaterialsOrProductsCatalogItemForm.controls["LotRE"].enable();
    }else{
      this.EditMaterialsOrProductsCatalogItemForm.controls["LotRE"].disable();
    }
  }

  ValidateInvoiceRegularExpressionViability(){
    if(Boolean(this.EditMaterialsOrProductsCatalogItemForm.value.InvoiceREBand)){
      this.EditMaterialsOrProductsCatalogItemForm.controls["InvoiceRE"].enable();
    }else{
      this.EditMaterialsOrProductsCatalogItemForm.controls["InvoiceRE"].disable();
    }
  }

  ValidatePurchaseOrderRegularExpressionViability(){
    if(Boolean(this.EditMaterialsOrProductsCatalogItemForm.value.PurchaseOrderREBand)){
      this.EditMaterialsOrProductsCatalogItemForm.controls["PurchaseOrderRE"].enable();
    }else{
      this.EditMaterialsOrProductsCatalogItemForm.controls["PurchaseOrderRE"].disable();
    }
  }

  ValidatePackingListRegularExpressionViability(){
    if(Boolean(this.EditMaterialsOrProductsCatalogItemForm.value.PackingListREBand)){
      this.EditMaterialsOrProductsCatalogItemForm.controls["PackingListRE"].enable();
    }else{
      this.EditMaterialsOrProductsCatalogItemForm.controls["PackingListRE"].disable();
    }
  }

  ValidateSerialNumberRegularExpressionViability(){
    if(Boolean(this.EditMaterialsOrProductsCatalogItemForm.value.SerialNumberREBand)){
      this.EditMaterialsOrProductsCatalogItemForm.controls["SerialNumberRE"].enable();
    }else{
      this.EditMaterialsOrProductsCatalogItemForm.controls["SerialNumberRE"].disable();
    }
  }

  ValidateRANRegularExpressionViability(){
    if(Boolean(this.EditMaterialsOrProductsCatalogItemForm.value.RANREBand)){
      this.EditMaterialsOrProductsCatalogItemForm.controls["RANRE"].enable();
    }else{
      this.EditMaterialsOrProductsCatalogItemForm.controls["RANRE"].disable();
    }
  }

  GetPackingMaterialsCatalog(){
    this.CatalogsService.GetPackingMaterialsCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp===null){
          console.error("No existen materiales de empaque para este Cliente");
        }else{
          this.PackingMaterialDetail = resp.data
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtner la información solicitada","error");
      }
    })
  }

  GetEmptyEquipmentCatalog(){
    this.CatalogsService.GetEmptyEquipmentCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp===null){
          console.error("No existen equipos vacios para este Cliente");
        }else{
          this.EmptyEquipmnetDetails = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtner la información solicitada","error");
      }
    })
  }

  AddBlankElement(Op:number){
    if(Op===2){
      this.PackingMaterial.push({ID:0,Description:"",RequiredAmount:0})
    }else{
      this.EmptyEquipment.push({ID:0,Description:"",RequiredAmount:0})
    }
  }

  RemoveElement(Op:number,Index:number){
    if(Op===2){
      if(Index === 0){
        this.PackingMaterial.pop();
        this.PackingMaterial=[];
      }else{
        this.PackingMaterial = this.PackingMaterial.splice(Index,1);
      }
      
    }else{
      if(Index === 0){
        this.EmptyEquipment.pop();
        this.EmptyEquipment=[];
      }else{
        this.EmptyEquipment = this.EmptyEquipment.splice(Index,1);
      }
    }
  }

  SaveUpdateMaterialOrProductItem(){
    this.MaterialsOrProductsUpdatedItem={
      SKU: Number(this.EditMaterialsOrProductsCatalogItemForm.value.SKU),
      EAN: String(this.EditMaterialsOrProductsCatalogItemForm.value.EAN),
      Description: String(this.EditMaterialsOrProductsCatalogItemForm.value.Description),
      PartNumber: String(this.EditMaterialsOrProductsCatalogItemForm.value.PartNumber),
      Equivalent: String(this.EditMaterialsOrProductsCatalogItemForm.value.Equivalent),
      UnitOfMeasurement: String(this.EditMaterialsOrProductsCatalogItemForm.value.UnitOfMeasurement),
      SNP: Number(this.EditMaterialsOrProductsCatalogItemForm.value.SNP),
      ExpirationDateAlert: (Number(this.EditMaterialsOrProductsCatalogItemForm.value.ExpirationDateAlert) === 0 ? 0 : Number(this.EditMaterialsOrProductsCatalogItemForm.value.ExpirationDateAlert)),
      ItemBlockingByExpiration: (Number(this.EditMaterialsOrProductsCatalogItemForm.value.ItemBlockingByExpiration) === 0 ? 0 : Number(this.EditMaterialsOrProductsCatalogItemForm.value.ItemBlockingByExpiration)),
      WeightUnit: String(this.EditMaterialsOrProductsCatalogItemForm.value.UnitWeight),
      TareWeight: Number(this.EditMaterialsOrProductsCatalogItemForm.value.TareWaight),
      ExpirationDate: (String(this.EditMaterialsOrProductsCatalogItemForm.value.ExpirationDate) === "true" ? true:false),
      ManufactureDate: (String(this.EditMaterialsOrProductsCatalogItemForm.value.ManufactureDate) === "true" ? true:false),
      IMMEX: (String(this.EditMaterialsOrProductsCatalogItemForm.value.IMMEX) === "true" ? true:false),
      Weight: (String(this.EditMaterialsOrProductsCatalogItemForm.value.Weight) === "true" ? true:false),
      Lot: (String(this.EditMaterialsOrProductsCatalogItemForm.value.Lot) === "true" ? true:false),
      Invoice: (String(this.EditMaterialsOrProductsCatalogItemForm.value.Invoice) === "true" ? true:false),
      PurchaseOrder: (String(this.EditMaterialsOrProductsCatalogItemForm.value.PurchaseOrder) === "true" ? true:false),
      PackingList: (String(this.EditMaterialsOrProductsCatalogItemForm.value.PackingList) === "true" ? true:false),
      SerialNumber: (String(this.EditMaterialsOrProductsCatalogItemForm.value.SerialNumber) === "true" ? true:false),
      Origin: (String(this.EditMaterialsOrProductsCatalogItemForm.value.Origin) === "true" ? true:false),
      Destination: (String(this.EditMaterialsOrProductsCatalogItemForm.value.Destination) === "true" ? true:false),
      RAN: (String(this.EditMaterialsOrProductsCatalogItemForm.value.RAN) === "true" ? true:false),
      Repack: (String(this.EditMaterialsOrProductsCatalogItemForm.value.Repack) === "true" ? true:false),
      JOB:(String(this.EditMaterialsOrProductsCatalogItemForm.value.JOB) === "true" ? true:false),
      CDN:(String(this.EditMaterialsOrProductsCatalogItemForm.value.CDN) === "true" ? true:false),
      Status: String(this.EditMaterialsOrProductsCatalogItemForm.value.Status),
      Customer: this.Customer.ShortName,
      Code: Number(this.EditMaterialsOrProductsCatalogItemForm.value.Code),
      PackagingMaterials: this.PackingMaterial,
      EmptyEquipment: this.EmptyEquipment,
      Type: 1,
      LotRE: (String(this.EditMaterialsOrProductsCatalogItemForm.value.LotREBand) === "true" ? String(this.EditMaterialsOrProductsCatalogItemForm.value.LotRE) : ''),
      InvoiceRE: (String(this.EditMaterialsOrProductsCatalogItemForm.value.InvoiceREBand) === "true" ? String(this.EditMaterialsOrProductsCatalogItemForm.value.InvoiceRE) : ''),
      PurchaseOrderRE: (String(this.EditMaterialsOrProductsCatalogItemForm.value.PurchaseOrderREBand) === "true" ? String(this.EditMaterialsOrProductsCatalogItemForm.value.PurchaseOrderRE) : ''),
      PackingListRE: (String(this.EditMaterialsOrProductsCatalogItemForm.value.PackingListREBand) === "true" ? String(this.EditMaterialsOrProductsCatalogItemForm.value.PackingListRE) : ''),
      SerialNumberRE: (String(this.EditMaterialsOrProductsCatalogItemForm.value.SerialNumberREBand) === "true" ? String(this.EditMaterialsOrProductsCatalogItemForm.value.SerialNumberRE) : ''),
      RANRE: (String(this.EditMaterialsOrProductsCatalogItemForm.value.RANREBand) === "true" ? String(this.EditMaterialsOrProductsCatalogItemForm.value.RANRE) : ''),
      LotREBand: (String(this.EditMaterialsOrProductsCatalogItemForm.value.LotREBand) === "true" ? true:false),
      InvoiceREBand: (String(this.EditMaterialsOrProductsCatalogItemForm.value.InvoiceREBand) === "true" ? true:false),
      PurchaseOrderREBand: (String(this.EditMaterialsOrProductsCatalogItemForm.value.PurchaseOrderREBand) === "true" ? true:false),
      PackingListREBand: (String(this.EditMaterialsOrProductsCatalogItemForm.value.PackingListREBand) === "true" ? true:false),
      SerialNumberREBand: (String(this.EditMaterialsOrProductsCatalogItemForm.value.SerialNumberREBand) === "true" ? true:false),
      RANREBand: (String(this.EditMaterialsOrProductsCatalogItemForm.value.RANREBand) === "true" ? true:false),
      Category: String(this.EditMaterialsOrProductsCatalogItemForm.value.Category),
      Classification: "",
      SlitWidth: 0,
      SlitWidthUnit: "",
      Grade:""
    }

    this.CatalogsService.UpdateOneMaterialsOrProductsCatalogItem(this.MaterialsOrProductsUpdatedItem,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo el Item de manera satisfactoria","success");
      },error:(err)=>{
        Swal.fire("Error","Algo impide que se actualize el Item de manera correcta","error");
      }
    });

    this.UpdateViewForMaterialOrProduct(this.MaterialsOrProductsUpdatedItem);
    this.CleanMaterialOrProductObject();
  }

  SaveUpdatePackingMaterialItem(){
    this.PackingMaterialUpdatedItem={
      Description: String(this.EditPackingMaterialsCatalogItemForm.value.Description),
      MaterialType: String(this.EditPackingMaterialsCatalogItemForm.value.MaterialType),
      UnitCost: Number(this.EditPackingMaterialsCatalogItemForm.value.UnitCost),
      Currency: String(this.EditPackingMaterialsCatalogItemForm.value.Currency),
      DeliveryTime: Number(this.EditPackingMaterialsCatalogItemForm.value.DeliveryTime),
      Customer: this.Customer.ShortName,
      Type: 2,
      Code: Number(this.EditPackingMaterialsCatalogItemForm.value.Code),
      Status: String(this.EditPackingMaterialsCatalogItemForm.value.Status)
    }

    this.CatalogsService.UpdateOnePackingMaterialCatalogItem(this.PackingMaterialUpdatedItem,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo el Item de manera satisfactoria","success");
      },error:(err)=>{
        Swal.fire("Error","Algo impide que se actualize el Item de manera correcta","error");
      }
    });

    this.UpdateViewForPackingMaterial(this.PackingMaterialUpdatedItem);
    this.CleanPackingMaterialObject();
  }

  SaveUpdateEmptyEquipmentItem(){
    this.EmptyEquipmentUpdatedItem={
      Code: Number(this.EditEmptyEquipmentCatalogItemForm.value.Code),
      Description: String(this.EditEmptyEquipmentCatalogItemForm.value.Description),
      Name: String(this.EditEmptyEquipmentCatalogItemForm.value.Name),
      EquipmentType: String(this.EditEmptyEquipmentCatalogItemForm.value.EquipmentType),
      Classification: String(this.EditEmptyEquipmentCatalogItemForm.value.Classification),
      Customer: this.Customer.ShortName,
      Type: 3,
      Status: String(this.EditEmptyEquipmentCatalogItemForm.value.Status)
    }

    this.CatalogsService.UpdateOneEmptyEquipmentCatalogItem(this.EmptyEquipmentUpdatedItem,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo el Item de manera satisfactoria","success");
      },error:(err)=>{
        Swal.fire("Error","Algo impide que se actualize el Item de manera correcta","error");
      }
    });

    this.UpdateViewForEmptyEquipment(this.EmptyEquipmentUpdatedItem);
    this.CleanEmptyEquipmentObject();
  }

  SaveUpdateLocation(){
    let NewLocation:Locations = {
      Name: String(this.EditLocationForm.value.Name),
      Type: String(this.EditLocationForm.value.Type),
      Min: (this.EditLocationForm.controls["Min"].disabled ? 0 : Number(this.EditLocationForm.value.Min)),
      Max: (this.EditLocationForm.controls["Max"].disabled ? 0 : Number(this.EditLocationForm.value.Max)),
      MinBand: Boolean(this.EditLocationForm.value.MinBand),
      MaxBand: Boolean(this.EditLocationForm.value.MaxBand),
      Customer: this.Customer.ShortName,
      Warehouse: this.Warehouse,
      Zone: String(this.EditLocationForm.value.Zone),
      Category: String(this.EditLocationForm.value.Category)
    }
    this.CatalogsService.UpdateOneLocation(this.SelectedLocation,NewLocation,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo la ubicación","success");
        this.SelectedLocation = NewLocation;
        this.CleanLocationObject();
      },error:(err)=>{
        Swal.fire("Error","Algo impide actualizar la ubicación","error");
      }
    })
  }

  SetDescription(Op:number,Code:number,Index:number){
    if(Op===2){
      for(const element of this.PackingMaterialDetail){
        if(element.Code.valueOf() === Number(Code)){
          this.PackingMaterial[Index].ID = Number(Code);
          this.PackingMaterial[Index].Description = element.Description
          break;
        }
      }
    }else{
      for(const element of this.EmptyEquipmnetDetails){
        if(element.Code.valueOf() === Number(Code)){
          this.EmptyEquipment[Index].ID = Number(Code);
          this.EmptyEquipment[Index].Description = element.Description
          break;
        }
      }
    }
  }

  SetRepackingVisibility(){
    if(this.IsRepackedItem){
      this.EditMaterialsOrProductsCatalogItemForm.patchValue({
        Repack:false
      });
      this.IsRepackedItem=false;
    }else{
      this.EditMaterialsOrProductsCatalogItemForm.patchValue({
        Repack:true
      });
      this.IsRepackedItem=true;
    }
  }

  CleanMaterialOrProductObject(){
    this.SelectedItemMaterialsOrProductos={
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
  }

  CleanPackingMaterialObject(){
    this.SelectedItemPackingMaterial = {
    Description: "",
    MaterialType: "",
    UnitCost: 0,
    Currency: '',
    DeliveryTime: 0,
    Customer: "",
    Type: 0,
    Code: 0,
    Status: ""
  }
  }

  CleanEmptyEquipmentObject(){
    this.SelectedItemEmptyEquipment={
      Description: "",
      Name: "",
      EquipmentType: "",
      Code: 0,
      Classification: "",
      Customer: "",
      Type: 0,
      Status: ""
    }
  }

  CleanLocationObject(){
    this.SelectedLocation={
      Name: "",
      Type: "",
      Min: 0,
      Max: 0,
      MinBand: false,
      MaxBand: false,
      Customer: "",
      Warehouse: "",
      Zone: "",
      Category:""
    }
  }

  UpdateViewForMaterialOrProduct(Item:CatalogItems){
    let index=this.MaterialsOrProductsDetails.findIndex(element => element.Code === Item.Code);
    this.MaterialsOrProductsDetails[index] = Item;
  }

  UpdateViewForPackingMaterial(Item:PackingMaterial){
    let index = this.PackingMaterialDetail.findIndex(element => element.Code === Item.Code);
    console.log(this.PackingMaterialDetail[index]);
    this.PackingMaterialDetail[index] = Item;
  }

  UpdateViewForEmptyEquipment(Item:EmptyEquipment){
    let index = this.EmptyEquipmnetDetails.findIndex(element => element.Code === Item.Code);
    this.EmptyEquipmnetDetails[index] = Item;
  }

  ExportarExcel(){
    if(this.MaterialsOrProductsSectionBand){
      CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Materials or Products Catalog Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.MaterialsOrProductsDetails,"Catálogo Productos "+this.Customer.ShortName);
    }else if(this.PackingMaterialSectionBand){
      CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Packaging Materials Catalog Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.PackingMaterialDetail,"Catálogo Mat Empaque "+this.Customer.ShortName);
    }else if(this.EmptyEquipmentSectionBand){
      CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Empty Equipment Catalog Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.EmptyEquipmnetDetails,"Catálogo EV "+this.Customer.ShortName);
    }else{
      CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Locations Catalog Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.LocationsDetails,"Catálogo Ubicaciones "+this.Customer.ShortName);
    }
  }

  EnableExcelButton():boolean{
    let enable:boolean = true;
    if(this.MaterialsOrProductsSectionBand && this.MaterialsOrProductsDetails.length>0){
      enable = false;
    }else if(this.PackingMaterialSectionBand && this.PackingMaterialDetail.length>0){
      enable = false
    }else if(this.EmptyEquipmentSectionBand && this.EmptyEquipmnetDetails.length>0){
      enable = false;
    }else if(this.LocationsSectionBand && this.LocationsDetails.length>0){
      enable = false
    }

    return enable;
  }
}
