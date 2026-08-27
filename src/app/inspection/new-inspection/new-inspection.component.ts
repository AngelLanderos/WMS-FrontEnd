import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import { CatalogService } from '../../catalog/Services/catalog.service.js';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CatalogItems } from '../../catalog/Interfaces/catalog.js';
import { Inspection } from '../Interfaces/inspection.js';
import moment from 'moment';
import { User } from '../../shared/Interfaces/user';
import { BackOrder } from '../../shared/Interfaces/others.js';
import { ShipmentPlan } from '../../shipment-plan/Interfaces/shipment-plan.js';
import { ShipmentPlanService } from '../../shipment-plan/Services/shipment-plan.service.js';
import { InspectionService } from '../Services/inspection.service.js';
import { InventoryService } from '../../Inventory/Services/inventory.service.js';
import { Inventory } from '../../Inventory/Interfaces/inventory.js';

@Component({
  selector: 'app-new-inspection',
  standalone: false,
  templateUrl: './new-inspection.component.html',
  styleUrl: './new-inspection.component.css'
})
export class NewInspectionComponent implements OnInit{

  private CustomersService =inject(CustomerService);
  private CatalogsService = inject(CatalogService);
  private ShipmentsPlanService = inject(ShipmentPlanService);
  private InspectionsService = inject(InspectionService);
  private InventorysService = inject(InventoryService);

  private router = inject(Router);

  ItemsPerPage:number[]=[15,15];
  Items:CatalogItems[]=[];
  pages:number[]=[1,1];
  page:number=1
  busqueda:any;

  NewInspectionForm = new FormGroup({
    EAN: new FormControl(''),
    PartNumber: new FormControl(''),
    UnitOfMeasurement: new FormControl('',Validators.required),
    PalletQRCode: new FormControl({value:'', disabled:true}),
    ManufactureDate: new FormControl({value:'', disabled:true}),
    ExpirationDate: new FormControl({value:'', disabled:true}),
    SNP: new FormControl(0),
    Container: new FormControl({value:'', disabled:true}),
    SKU: new FormControl({value:0, disabled:true}),
    RAN: new FormControl({value:'', disabled:true}),
    Description: new FormControl({value:'', disabled:true}),
    Invoice: new FormControl({value:'', disabled:true}),
    Lot: new FormControl({value:'', disabled:true}),
    UserPalletNumber: new FormControl({value:"",disabled:true}),
    PackingList: new FormControl({value:'', disabled:true}),
    SerialNumber: new FormControl({value:'', disabled:true}),
    Origin: new FormControl({value:'', disabled:true}),
    Destination: new FormControl({value:'', disabled:true}),
    PurchaseOrder: new FormControl({value:'', disabled:true}),
    JOB: new FormControl({value:'', disabled:true}),
    CDN: new FormControl({value:'', disabled:true}),
    InitWeight: new FormControl({value:0, disabled:true}),
    FinalWeight: new FormControl({value:0, disabled:true}),
    TareWeight: new FormControl({value:0, disabled:true}),
    BoxesQuantity: new FormControl({value:0, disabled:true}),
    PartsQuantity: new FormControl({value:0, disabled:true}),
    TotalQuantity: new FormControl({value:0, disabled:true},[Validators.min(1),Validators.required]),
  });

  CatalogItem:CatalogItems={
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
    JOB: false,
    CDN: false,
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

  CatalogItems:CatalogItems[]=[];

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

  ShipmentPlanFolio:String='';
  InspectionFolio:String='';
  InspectionName:String='';

  InspectionDetails:Inspection[]=[];
  InspectionItems:Inspection[]=[];
  InspectionItemsToShow:Inspection[]=[];
  // ItemsWithInspectionOK:Requirement[]=[];
  // ItemsWithInspectionNG:Requirement[]=[];
  UninspectedItems:Inspection[]=[];

  NewInspection:Inspection[]=[];

  SelectedInspection:Inspection={
    InspectionFolio: "",
    PickingFolio: "",
    InspectionName: "",
    InspectionDate: new Date(),
    RelatedInventory: "",
    DeliveryDate: "",
    Container: "",
    ItemCode: 0,
    ItemCategory: "",
    Location: "",
    Warehouse: "",
    Customer: "",
    Status: "",
    SKU: 0,
    EAN: "",
    RAN: "",
    Description: "",
    PartNumber: "",
    Equivalent: "",
    SNP: 0,
    Invoice: "",
    Lot: "",
    PackingList: "",
    SerialNumber: "",
    Origin: "",
    Destination: "",
    ExpirationDate: new Date(),
    InspectedExpirationDate:"",
    ManufatureDate: new Date(),
    Weight: 0,
    WeightUnit: "",
    PurchaseOrder: "",
    CustomerPO:"",
    PickedQuantity: 0,
    InspectedQuantity: 0,
    CustomerReference: "",
    UserEmployee_ID: 0,
    PalletFolio: "",
    InspectedPalletFolio:"",
    PalletNumber: 0,
    UserPalletNumber: "",
    JOB: "",
    CDN: "",
    UnitOfMeasurement: "",
    Comment: "",
    Grade: "",
    Load: "",
    SlitWidth: 0,
    SlitWidthUnit: ""
  }

  SelectedInspectionToUpdate:Inspection={
    InspectionFolio: "",
    PickingFolio: "",
    InspectionName: "",
    InspectionDate: new Date(),
    RelatedInventory: "",
    DeliveryDate: "",
    Container: "",
    ItemCode: 0,
    ItemCategory: "",
    Location: "",
    Warehouse: "",
    Customer: "",
    Status: "",
    SKU: 0,
    EAN: "",
    RAN: "",
    Description: "",
    PartNumber: "",
    Equivalent: "",
    SNP: 0,
    Invoice: "",
    Lot: "",
    PackingList: "",
    SerialNumber: "",
    Origin: "",
    Destination: "",
    ExpirationDate: new Date(),
    InspectedExpirationDate:"",
    ManufatureDate: new Date(),
    Weight: 0,
    WeightUnit: "",
    PurchaseOrder: "",
    CustomerPO:"",
    PickedQuantity: 0,
    InspectedQuantity: 0,
    CustomerReference: "",
    UserEmployee_ID: 0,
    PalletFolio: "",
    InspectedPalletFolio:"",
    PalletNumber: 0,
    UserPalletNumber: "",
    JOB: "",
    CDN: "",
    UnitOfMeasurement: "",
    Comment: "",
    Grade: "",
    Load: "",
    SlitWidth: 0,
    SlitWidthUnit: ""
  }

  InspectionPercentage:Number=0;

  VariousItemsBand:Boolean=false;

  CommentBand:Boolean = false;
  ErrorCounter:number = 0;
  ValidationsCounter:number=1;
  EndInspectionBand:Boolean=false;

  ShipmentsPlan:ShipmentPlan[]=[];
  BackOrder:BackOrder[]=[];
  BackOrderNoStock:BackOrder[]=[];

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

  PalletInventory:Inventory[] = [];

  indexInspectionItem:number=0;
  indexInspection:number=0;

  ColumText:string='';

  ngOnInit(): void {
    this.ErrorCounter = 0;
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxRequirementFolio = sessionStorage.getItem("InspectionFolio");
    this.InspectionFolio = AuxRequirementFolio ? AuxRequirementFolio : '';

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['/Inspection/InspectionDetail']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        this.ShipmentPlanFolio = "SP"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
        this.GetInspectionDetails();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }

  GenerateInspectionList(){
    let A=0,B=0,C=0,NoStock=0,InspectionA:Inspection[]=[],ItemsB:Inspection[]=[],ItemsC:Inspection[]=[],QtyB=0,QtyC=0;
    let UniqueSKUB=[],UniqueSKUC=[],SKUB:Number[]=[],SKUC:Number[]=[];
    let IndexB=[],IndexC=[], InspectionB:Inspection[]=[],InspectionC:Inspection[]=[];
    this.InspectionDetails.forEach((element)=>{
      if(element.ItemCategory === "A"){
        A++;
        element.Status = "Selected For Inspection"
        InspectionA.push(element);
      }else if(element.ItemCategory === "B"){
        B++;
        SKUB.push(element.SKU);
        ItemsB.push(element);
      }else if(element.ItemCategory === "C"){
        C++;
        SKUC.push(element.SKU);
        ItemsC.push(element);
      }
    });

    UniqueSKUB = [...new Set(SKUB)]; 
    UniqueSKUC = [...new Set(SKUC)];

    QtyB = Math.ceil(UniqueSKUB.length*0.8);
    QtyC = Math.ceil(UniqueSKUC.length*0.2);

    IndexB = this.GenerateRandomIndex(QtyB,0,UniqueSKUB.length-1);
    IndexC = this.GenerateRandomIndex(QtyC,0,UniqueSKUC.length-1);

    this.InspectionItems = InspectionA;

    IndexB.forEach((I)=>{
      let Aux = ItemsB.filter(element => element.SKU === UniqueSKUB[Number(I)]);
      if(Aux.length > 1){
        Aux.forEach(item => {
          item.Status = "Selected For Inspection";
          InspectionB.push(item);
        })
      }else{
        Aux[0].Status = "Selected For Inspection";
        InspectionB.push(Aux[0]);
      }
    });

    IndexC.forEach((I)=>{
      let Aux = ItemsC.filter(element => element.SKU === UniqueSKUC[Number(I)]);
      if(Aux.length > 1){
        Aux.forEach(item => {
          item.Status = "Selected For Inspection";
          InspectionC.push(item);
        })
      }else{
        Aux[0].Status = "Selected For Inspection";
        InspectionC.push(Aux[0]);
      }
    });

    this.InspectionItems = [...InspectionA,...InspectionB,...InspectionC];

    console.log("Inspection Items: ",this.InspectionItems);
  
    this.InspectionItems.sort((a, b) => {
      return a.Description.localeCompare(b.Description.valueOf()) || (a.ExpirationDate !== null && b.ExpirationDate !== null ?  a.ExpirationDate.valueOf() - b.ExpirationDate.valueOf() : 0)
    });

    this.InspectionItemsToShow = structuredClone(this.InspectionItems);

    const InspectionItemsSet = new Set(this.InspectionItems);
    this.UninspectedItems = this.InspectionDetails.filter(item => !InspectionItemsSet.has(item));

    this.InspectionPercentage = Math.ceil((this.InspectionItems.length/this.InspectionDetails.length)*100);
  }

  GetInspectionDetails(){
    this.InspectionsService.GetInspectionDetails(this.Warehouse,this.Customer.ShortName,this.InspectionFolio,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Notificación","No hay resusltado para la información solicitada","warning");
        }else{
          this.InspectionDetails = resp.data;
          this.InspectionName = this.InspectionDetails[0].InspectionName;
          if(this.InspectionDetails[0].UnitOfMeasurement === "Pallet"){
            this.ColumText = "Pallet Folio";
            this.InspectionDetails.forEach((element)=>{
              element.InspectedQuantity = 1;
            })
          }else{
            this.ColumText = "Exp.";
          }
          this.GenerateInspectionList();
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información del requerimiento","error");
      }
    })
  }

  GenerateRandomIndex(Qty:number, min:number, max:number){
    if(Qty > (max - min +1)){

    }
    const RandomIndex = new Set();
    while(RandomIndex.size<Qty){
      const Random = Math.floor(Math.random() * (max - min +1))+min;
      RandomIndex.add(Random);
    }

    return Array.from(RandomIndex);
  }

  // SetItemOnInspectionForm(SelectItem:Inspection){
  //   this.SelectedInspection = SelectItem;
  //   this.NewInspectionForm.patchValue({
  //     EAN:SelectItem.EAN.valueOf(),
  //     PartNumber:SelectItem.PartNumber.valueOf()
  //   });

  //   switch(this.Customer.ShortName){
  //     case "RABBIT":
  //       this.GetItemFromCatalogByEAN();
  //       break;
  //     default:
  //       this.GetItemFromCatalogByPartNumberOrEquivalent();
  //       break;
  //   }
  // }

  // // GetItemFromCatalogBySKU(){
  // //   if(this.NewInspectionForm.value.SKU === 0){
  // //     this.CatalogItem = {
  // //       SKU: 0,
  // //       EAN: "",
  // //       Description: "",
  // //       PartNumber: "",
  // //       Equivalent: "",
  // //       UnitOfMeasurement: "",
  // //       SNP: 0,
  // //       ExpirationDateAlert: 0,
  // //       ItemBlockingByExpiration: 0,
  // //       WeightUnit: "",
  // //       TareWeight: 0,
  // //       ExpirationDate: false,
  // //       ManufactureDate: false,
  // //       IMMEX: false,
  // //       Weight: false,
  // //       Lot: false,
  // //       Invoice: false,
  // //       PurchaseOrder: false,
  // //       PackingList: false,
  // //       SerialNumber: false,
  // //       Origin: false,
  // //       Destination: false,
  // //       RAN: false,
  // //       Repack: false,
  // //       JOB: false,
  // //       CDN: false,
  // //       Status: "",
  // //       Customer: "",
  // //       Code: 0,
  // //       PackagingMaterials: [],
  // //       EmptyEquipment: [],
  // //       Type: 0,
  // //       LotRE: "",
  // //       InvoiceRE: "",
  // //       PurchaseOrderRE: "",
  // //       PackingListRE: "",
  // //       SerialNumberRE: "",
  // //       RANRE: "",
  // //       LotREBand: false,
  // //       InvoiceREBand: false,
  // //       PurchaseOrderREBand: false,
  // //       PackingListREBand: false,
  // //       SerialNumberREBand: false,
  // //       RANREBand: false,
  // //       Category: "",
  // //       Classification: "",
  // //       SlitWidth: 0,
  // //       SlitWidthUnit: "",
  // //       Grade:""
  // //     }

  // //     this.ResetToInitialState();
  // //     this.NewInspectionForm.patchValue({
  // //       SKU: 0,
  // //       EAN: '',
  // //       RAN: '',
  // //       PartNumber: '',
  // //       Description: '',
  // //       SNP: 0,
  // //       Invoice: '',
  // //       Lot: '',
  // //       PackingList: '',
  // //       SerialNumber: '',
  // //       Origin: '',
  // //       Destination: '',
  // //       ExpirationDate: '',
  // //       ManufactureDate: '',
  // //       PurchaseOrder: '',
  // //       JOB:"",
  // //       CDN:"",
  // //       PartsQuantity: 0,
  // //       BoxesQuantity: 0,
  // //       TotalQuantity:0
  // //     });
  // //     return;
  // //   }

  // //   this.CatalogsService.GetMaterialsOrProductsCatalogBySKU(this.Customer.ShortName,Number(this.NewInspectionForm.value.SKU),this.Token).subscribe({
  // //     next:(resp)=>{
  // //       if(resp === null){
  // //         Swal.fire("Error","No se encontro ningun Item del Catálogo con el SKU indicado","warning");
  // //       }else if(resp.status === 200 && resp.data.length === 1){
  // //         this.CatalogItem = resp.data[0];
  // //         if(this.ValidateIfProductIsInRequirement(this.CatalogItem.Code)){
  // //           if(this.ValidateIfProductIsInInspection(this.CatalogItem.Code)){
  // //             this.AddValidatorsToForm(this.CatalogItem);
  // //           }else{
  // //             Swal.fire("Advertencia","El SKU ingresado pertenece a la ruta, pero no a los items para inspección","warning");
  // //             this.NewInspectionForm.patchValue({
  // //               SKU:0
  // //             });
  // //           }
  // //         }else{
  // //           Swal.fire("Advertencia","El SKU ingresado no pertenece a la ruta","warning");
  // //           this.NewInspectionForm.patchValue({
  // //             SKU:0
  // //           });
  // //         }
  // //       }else if(resp.status === 200 && resp.data.length > 1){
  // //         Swal.fire("Advertencia","El SKU ingresado arrojo mas de un resultado, seleccione el correcto","warning");
  // //         this.CatalogItems = resp.data;
  // //         this.VariousItemsBand = true;
  // //       }
  // //     },error:(err)=>{
  // //       Swal.fire("Error","Algo impide obtener un resultado","error");
  // //     }
  // //   })
  // // }

  // // GetItemFromCatalogByEAN(){
  // //   if(this.NewInspectionForm.value.EAN === ""){
  // //     this.CatalogItem = {
  // //       SKU: 0,
  // //       EAN: "",
  // //       Description: "",
  // //       PartNumber: "",
  // //       Equivalent: "",
  // //       UnitOfMeasurement: "",
  // //       SNP: 0,
  // //       ExpirationDateAlert: 0,
  // //       ItemBlockingByExpiration: 0,
  // //       WeightUnit: "",
  // //       TareWeight: 0,
  // //       ExpirationDate: false,
  // //       ManufactureDate: false,
  // //       IMMEX: false,
  // //       Weight: false,
  // //       Lot: false,
  // //       Invoice: false,
  // //       PurchaseOrder: false,
  // //       PackingList: false,
  // //       SerialNumber: false,
  // //       Origin: false,
  // //       Destination: false,
  // //       RAN: false,
  // //       Repack: false,
  // //       JOB: false,
  // //       CDN: false,
  // //       Status: "",
  // //       Customer: "",
  // //       Code: 0,
  // //       PackagingMaterials: [],
  // //       EmptyEquipment: [],
  // //       Type: 0,
  // //       LotRE: "",
  // //       InvoiceRE: "",
  // //       PurchaseOrderRE: "",
  // //       PackingListRE: "",
  // //       SerialNumberRE: "",
  // //       RANRE: "",
  // //       LotREBand: false,
  // //       InvoiceREBand: false,
  // //       PurchaseOrderREBand: false,
  // //       PackingListREBand: false,
  // //       SerialNumberREBand: false,
  // //       RANREBand: false,
  // //       Category: "",
  // //       Classification: "",
  // //       SlitWidth: 0,
  // //       SlitWidthUnit: "",
  // //       Grade:""
  // //     }

  // //     this.ResetToInitialState();
  // //     this.NewInspectionForm.patchValue({
  // //       SKU: 0,
  // //       EAN: '',
  // //       RAN: '',
  // //       PartNumber: '',
  // //       Description: '',
  // //       SNP: 0,
  // //       Invoice: '',
  // //       Lot: '',
  // //       PackingList: '',
  // //       SerialNumber: '',
  // //       Origin: '',
  // //       Destination: '',
  // //       ExpirationDate: '',
  // //       ManufactureDate: '',
  // //       PurchaseOrder: '',
  // //       JOB:"",
  // //       CDN:"",
  // //       PartsQuantity: 0,
  // //       BoxesQuantity: 0,
  // //       TotalQuantity:0
  // //     });
  // //     return;
  // //   }

  // //   this.CatalogsService.GetMaterialsOrProductsCatalogByEAN(this.Customer.ShortName,String(this.NewInspectionForm.value.EAN),this.Token).subscribe({
  // //     next:(resp)=>{
  // //       if(resp === null){
  // //         Swal.fire("Error","No se encontro ningun Item del Catálogo con el EAN indicado, desea registrarlo","warning");
  // //       }else if(resp.status === 200 && resp.data.length === 1){
  // //         this.CatalogItem = resp.data[0];
  // //         if(this.ValidateIfProductIsInRequirement(this.CatalogItem.Code)){
  // //           if(this.ValidateIfProductIsInInspection(this.CatalogItem.Code)){
  // //             this.AddValidatorsToForm(this.CatalogItem);
  // //           }else{
  // //             Swal.fire("Advertencia","El EAN ingresado pertenece a la ruta, pero no a los items para inspección","warning");
  // //             this.NewInspectionForm.patchValue({
  // //               EAN:""
  // //             });
  // //           }
  // //         }else{
  // //           Swal.fire("Advertencia","El EAN ingresado no pertenece a la ruta","warning");
  // //           this.NewInspectionForm.patchValue({
  // //             EAN:""
  // //           });
  // //         }
  // //       }else if(resp.status === 200 && resp.data.length > 1){
  // //         Swal.fire("Advertencia","El EAN ingresado arrojo mas de un resultado, seleccione el correcto","warning");
  // //         this.CatalogItems = resp.data;
  // //         this.VariousItemsBand = true;
  // //       }
  // //     },error:(err)=>{
  // //       Swal.fire("Error","Algo impide obtener un resultado","error");
  // //     }
  // //   })
  // // }

  // // SetPartNumberFromCatalog(Item:CatalogItems){
  // //   this.NewInspectionForm.patchValue({
  // //     PartNumber: Item.PartNumber.valueOf()
  // //   });

  // //   this.GetItemFromCatalogByPartNumberOrEquivalent();
  // // }

  // // GetItemFromCatalogByPartNumberOrEquivalent(){
  // //   if(this.NewInspectionForm.value.PartNumber === ""){
  // //     this.CatalogItem = {
  // //       SKU: 0,
  // //       EAN: "",
  // //       Description: "",
  // //       PartNumber: "",
  // //       Equivalent: "",
  // //       UnitOfMeasurement: "",
  // //       SNP: 0,
  // //       ExpirationDateAlert: 0,
  // //       ItemBlockingByExpiration: 0,
  // //       WeightUnit: "",
  // //       TareWeight: 0,
  // //       ExpirationDate: false,
  // //       ManufactureDate: false,
  // //       IMMEX: false,
  // //       Weight: false,
  // //       Lot: false,
  // //       Invoice: false,
  // //       PurchaseOrder: false,
  // //       PackingList: false,
  // //       SerialNumber: false,
  // //       Origin: false,
  // //       Destination: false,
  // //       RAN: false,
  // //       Repack: false,
  // //       JOB: false,
  // //       CDN: false,
  // //       Status: "",
  // //       Customer: "",
  // //       Code: 0,
  // //       PackagingMaterials: [],
  // //       EmptyEquipment: [],
  // //       Type: 0,
  // //       LotRE: "",
  // //       InvoiceRE: "",
  // //       PurchaseOrderRE: "",
  // //       PackingListRE: "",
  // //       SerialNumberRE: "",
  // //       RANRE: "",
  // //       LotREBand: false,
  // //       InvoiceREBand: false,
  // //       PurchaseOrderREBand: false,
  // //       PackingListREBand: false,
  // //       SerialNumberREBand: false,
  // //       RANREBand: false,
  // //       Category: "",
  // //       Classification: "",
  // //       SlitWidth: 0,
  // //       SlitWidthUnit: "",
  // //       Grade:""
  // //     }

  // //     this.ResetToInitialState();
  // //     this.NewInspectionForm.patchValue({
  // //       EAN: '',
  // //       PartNumber: '',
  // //       PalletQRCode:"",
  // //       ManufactureDate: '',
  // //       ExpirationDate: '',
  // //       SNP: 0,
  // //       SKU: 0,
  // //       RAN: '',
  // //       Description: '',
  // //       Invoice: '',
  // //       Lot: '',
  // //       UserPalletNumber:"",
  // //       PackingList: '',
  // //       SerialNumber: '',
  // //       Origin: '',
  // //       Destination: '',
  // //       PurchaseOrder: '',
  // //       JOB:"",
  // //       CDN:"",
  // //       InitWeight:0,
  // //       TareWeight:0,
  // //       PartsQuantity: 0,
  // //       BoxesQuantity: 0,
  // //       TotalQuantity:0
  // //     });
  // //     return;
  // //   }

  // //   this.CatalogsService.GetMaterialsOrProductsCatalogByPartNumber(this.Customer.ShortName,String(this.NewInspectionForm.value.PartNumber),this.Token).subscribe({
  // //     next:(resp)=>{
  // //       if(resp === null){
  // //         Swal.fire("Error","No se encontro ningun Item del Catálogo con el N°. Parte indicado, desea registrarlo","warning");
  // //       }else if(resp.status === 200 && resp.data.length === 1){
  // //         this.CatalogItem = resp.data[0];
  // //         if(this.ValidateIfProductIsInRequirement(this.CatalogItem.Code)){
  // //           if(this.ValidateIfProductIsInInspection(this.CatalogItem.Code)){
  // //             this.AddValidatorsToForm(this.CatalogItem);
  // //           }else{
  // //             Swal.fire("Advertencia","El N°. Parte ingresado pertenece "+(this.Customer.ShortName === "RABBIT" ? "a la ruta" : "al requerimiento")+", pero no a los items para inspección","warning");
  // //             this.NewInspectionForm.patchValue({
  // //               PartNumber:""
  // //             });
  // //           }
  // //         }else{
  // //           Swal.fire("Advertencia","El N°. Parte  ingresado no pertenece "+(this.Customer.ShortName === "RABBIT" ? "a la ruta" : "al requerimiento"),"warning");
  // //           this.NewInspectionForm.patchValue({
  // //             PartNumber:""
  // //           });
  // //         }
  // //       }else if(resp.status === 200 && resp.data.length > 1){
  // //         Swal.fire("Advertencia","El N°. Parte ingresado arrojo mas de un resultado, seleccione el correcto","warning");
  // //         this.CatalogItems = resp.data;
  // //         this.VariousItemsBand = true;
  // //       }
  // //     },error:(err)=>{
  // //       Swal.fire("Error","Algo impide obtener un resultado","error");
  // //     }
  // //   })
  // // }

  // // GetReservedInventoryByPallet(){
  // //   let QRCode = String(this.NewInspectionForm.value.PalletQRCode).toUpperCase();
  // //   let Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,PalletFolio:QRCode,Location:"Reserved"};

  // //   this.InventorysService.GetReservedInventoryByPallet(Filter,this.Token).subscribe({
  // //     next:(resp)=>{
  // //       if(resp === null){
  // //         Swal.fire("Error","La pallet que ingreso no cuenta con inventario reservado","error");
  // //       }else{
  // //         this.PalletInventory = resp.data[0];
  // //         let {IsInInscpection,indexInspection} = this.ValidateIfPalletIsInInspection();
  // //         if(IsInInscpection){
  // //           this.indexInspection = indexInspection;
  // //           let {IsInInspectionItems,indexInspectionItems} = this.ValidateIfPalletIsInIspectionItems();
  // //           if(IsInInspectionItems){
  // //             this.InspectionDetails[this.indexInspection].InspectedQuantity = 1;
  // //             this.indexInspectionItem = indexInspectionItems;
  // //             this.NewInspectionForm.patchValue({
  // //               ExpirationDate: (this.PalletInventory.ExpirationDate === null ? "" : this.PalletInventory.ExpirationDate.toString()),
  // //               ManufactureDate: (this.PalletInventory.ManufatureDate === null ? "" : this.PalletInventory.ManufatureDate.toString()),
  // //               Container: this.PalletInventory.Container.valueOf(),
  // //               RAN: this.PalletInventory.RAN.valueOf(),
  // //               Invoice: this.PalletInventory.Invoice.valueOf(),
  // //               Lot: this.PalletInventory.Lot.valueOf(),
  // //               UserPalletNumber: this.PalletInventory.UserPalletNumber.valueOf(),
  // //               PackingList: this.PalletInventory.PackingList.valueOf(),
  // //               SerialNumber: this.PalletInventory.SerialNumber.valueOf(),
  // //               Origin: this.PalletInventory.Origin.valueOf(),
  // //               Destination: this.PalletInventory.Description.valueOf(),
  // //               PurchaseOrder: this.PalletInventory.PurchaseOrder.valueOf(),
  // //               JOB: this.PalletInventory.JOB.valueOf(),
  // //               CDN: this.PalletInventory.CDN.valueOf(),
  // //               InitWeight: this.PalletInventory.InitWeight.valueOf(),
  // //               FinalWeight: this.PalletInventory.FinalWeight.valueOf()
  // //             });

  // //             this.NewInspectionForm.updateValueAndValidity();
  // //             console.log("EAN Control: ",this.NewInspectionForm.controls["EAN"].hasValidator(Validators.required));
  // //             console.log("Part Number Control: ",this.NewInspectionForm.controls["PartNumber"].hasValidator(Validators.required));
  // //             console.log("Unit Of Measurement Control: ",this.NewInspectionForm.controls["UnitOfMeasurement"].hasValidator(Validators.required));
  // //             console.log("Pallet QR Code Control: ",this.NewInspectionForm.controls["PalletQRCode"].hasValidator(Validators.required));
  // //             console.log("Manudacture Date Control: ",this.NewInspectionForm.controls["ManufactureDate"].hasValidator(Validators.required));
  // //             console.log("Expiration Date Control: ",this.NewInspectionForm.controls["ExpirationDate"].hasValidator(Validators.required));
  // //             console.log("SNP Control: ",this.NewInspectionForm.controls["SNP"].hasValidator(Validators.required));
  // //             console.log("RAN Control: ",this.NewInspectionForm.controls["RAN"].hasValidator(Validators.required));
  // //             console.log("Description Control: ",this.NewInspectionForm.controls["Description"].hasValidator(Validators.required));
  // //             console.log("Invoice Control: ",this.NewInspectionForm.controls["Invoice"].hasValidator(Validators.required));
  // //             console.log("Lot Control: ",this.NewInspectionForm.controls["Lot"].hasValidator(Validators.required));
  // //             console.log("User Pallet Number Control: ",this.NewInspectionForm.controls["UserPalletNumber"].hasValidator(Validators.required));
  // //             console.log("Packing List Control: ",this.NewInspectionForm.controls["PackingList"].hasValidator(Validators.required));
  // //             console.log("Serial Number Control: ",this.NewInspectionForm.controls["SerialNumber"].hasValidator(Validators.required));
  // //             console.log("Origin Control: ",this.NewInspectionForm.controls["Origin"].hasValidator(Validators.required));
  // //             console.log("Destination Control: ",this.NewInspectionForm.controls["Destination"].hasValidator(Validators.required));
  // //             console.log("Purchase Order Control: ",this.NewInspectionForm.controls["PurchaseOrder"].hasValidator(Validators.required));
  // //             console.log("JOB Control: ",this.NewInspectionForm.controls["JOB"].hasValidator(Validators.required));
  // //             console.log("CDN Control: ",this.NewInspectionForm.controls["CDN"].hasValidator(Validators.required));
  // //             console.log("Init Weight Control: ",this.NewInspectionForm.controls["PartNumber"].hasValidator(Validators.required));
  // //             console.log("Final Weight Control: ",this.NewInspectionForm.controls["PartNumber"].hasValidator(Validators.required));
  // //             console.log("Tare Weight Control: ",this.NewInspectionForm.controls["PartNumber"].hasValidator(Validators.required));
  // //             console.log("Box Qunatity Control: ",this.NewInspectionForm.controls["PartNumber"].hasValidator(Validators.required));
  // //             console.log("Parts Quantity Control: ",this.NewInspectionForm.controls["PartNumber"].hasValidator(Validators.required));
  // //             console.log("Total Parts Qauntity Control: ",this.NewInspectionForm.controls["PartNumber"].hasValidator(Validators.required));

  // //             this.InspectionDetails[indexInspection].Status = "Inactive";
  // //           }else{
  // //             Swal.fire("Advertencia","El pallet que ingreso pertence al requerimiento, pero no a los items para inspección","warning");
  // //           }
  // //         }else{
  // //           Swal.fire("Error","La pallet que ingreso no corresponde a al requerimiento","error");
  // //         }
  // //       }
  // //     },error:(err)=>{
  // //       Swal.fire("Error","Algo impide obtener un resultado","error");
  // //     }
  // //   });
  // //   this.NewInspectionForm.patchValue({
  // //     PalletQRCode:""
  // //   });
  // // }

  // // ValidateIfProductIsInRequirement(ItemCode:Number){
  // //   return this.InspectionDetails.some((element)=>element.ItemCode === ItemCode);
  // // }

  // // ValidateIfProductIsInInspection(ItemCode:Number){
  // //   return this.InspectionItems.some((element)=>element.ItemCode === ItemCode); 
  // // }

  // // ValidateIfPalletIsInIspectionItems(){
  // //   let IsInInspectionItems:Boolean=false, indexInspectionItems:number=0;
  // //   for(let i=0;i<this.InspectionItems.length;i++){
  // //     if(this.PalletInventory.PalletFolio === this.InspectionItems[i].PalletFolio && this.PalletInventory.Lot === this.InspectionItems[i].Lot && this.PalletInventory.UserPalletNumber === this.InspectionItems[i].UserPalletNumber && this.InspectionItems[i].Status === "Selected For Inspection"){
  // //       IsInInspectionItems = true;
  // //       indexInspectionItems = i;
  // //       break;
  // //     }
  // //   }

  // //   return {IsInInspectionItems,indexInspectionItems};
  // // }

  // // ValidateIfPalletIsInInspection(){
  // //   let IsInInscpection:Boolean=false, indexInspection:number=0;
  // //   for(let i=0;i<this.InspectionDetails.length;i++){
  // //     if(this.PalletInventory.PalletFolio === this.InspectionDetails[i].PalletFolio && this.PalletInventory.Lot === this.InspectionDetails[i].Lot && this.PalletInventory.UserPalletNumber === this.InspectionDetails[i].UserPalletNumber){
  // //       IsInInscpection = true;
  // //       indexInspection = i;
  // //       break;
  // //     }
  // //   }

  // //   return {IsInInscpection,indexInspection};
  // // }

  AddValidatorsToForm(Item:CatalogItems){
    this.CatalogItem = Item;
    this.NewInspectionForm.patchValue({
      SNP:Item.SNP.valueOf()
    });

    if(Item.SKU){
      console.log("SKU");
      this.NewInspectionForm.controls["SKU"].enable();
      this.NewInspectionForm.controls["SKU"].addValidators(Validators.required);
      this.NewInspectionForm.patchValue({
        SKU:Item.SKU.valueOf()
      });
      this.NewInspectionForm.controls["SKU"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["SKU"].disable();
    }

    if(Item.Weight){
      console.log("Weight");
      this.NewInspectionForm.controls["InitWeight"].enable(),
      this.NewInspectionForm.controls["InitWeight"].addValidators(Validators.required)
      this.NewInspectionForm.controls["InitWeight"].updateValueAndValidity();

      this.NewInspectionForm.controls["FinalWeight"].enable();
      this.NewInspectionForm.controls["FinalWeight"].addValidators(Validators.required);
      this.NewInspectionForm.controls["FinalWeight"].updateValueAndValidity();
    
      if(Item.TareWeight.valueOf() > 0){
        console.log("Tare");
        this.NewInspectionForm.controls["TareWeight"].enable();
        this.NewInspectionForm.patchValue({
          TareWeight:Item.TareWeight.valueOf()
        });
      }
    }else{
      this.NewInspectionForm.controls["InitWeight"].disable();
      this.NewInspectionForm.controls["TareWeight"].disable();
      this.NewInspectionForm.controls["FinalWeight"].disable();
    }

    if(Item.EAN!==""){
      console.log("EAN");
      this.NewInspectionForm.controls["EAN"].enable();
      this.NewInspectionForm.controls["EAN"].addValidators(Validators.required);
      this.NewInspectionForm.patchValue({
        EAN:Item.EAN.valueOf()
      });
      this.NewInspectionForm.controls["EAN"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["EAN"].disable();
    }

    if(Item.RAN){
      console.log("RAN");
      this.NewInspectionForm.controls["RAN"].enable();
      this.NewInspectionForm.controls["RAN"].addValidators(Validators.required);
      if(Item.RANREBand){
        this.NewInspectionForm.controls["RAN"].addValidators(Validators.pattern(Item.RANRE.valueOf()));
      }
      this.NewInspectionForm.controls["RAN"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["RAN"].disable();
    }

    if(Item.JOB){
      console.log("RAN");
      this.NewInspectionForm.controls["JOB"].enable();
      this.NewInspectionForm.controls["JOB"].addValidators(Validators.required);

      this.NewInspectionForm.controls["JOB"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["JOB"].disable();
    }

    if(Item.CDN){
      console.log("CDN");
      this.NewInspectionForm.controls["CDN"].enable();
      this.NewInspectionForm.controls["CDN"].addValidators(Validators.required);

      this.NewInspectionForm.controls["CDN"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["CDN"].disable();
    }

    if(Item.PartNumber!==""){
      console.log("PartNumber");
      this.NewInspectionForm.controls["PartNumber"].enable();
      this.NewInspectionForm.controls["PartNumber"].addValidators(Validators.required);
      this.NewInspectionForm.patchValue({
        PartNumber:Item.PartNumber.valueOf()
      });
      this.NewInspectionForm.controls["PartNumber"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["PartNumber"].disable();
    }

    if(Item.Description!==""){
      console.log("Description");
      this.NewInspectionForm.controls["Description"].enable();
      this.NewInspectionForm.controls["Description"].addValidators(Validators.required);
      this.NewInspectionForm.patchValue({
        Description:Item.Description.valueOf()
      });

      this.NewInspectionForm.controls["Description"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["Description"].disable();
    }

    if(Item.Invoice){
      console.log("Invoice");
      this.NewInspectionForm.controls["Invoice"].enable();
      this.NewInspectionForm.controls["Invoice"].addValidators(Validators.required);
      if(Item.InvoiceREBand){
        this.NewInspectionForm.controls["Invoice"].addValidators(Validators.pattern(Item.InvoiceRE.valueOf()));
      }
      this.NewInspectionForm.controls["Invoice"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["Invoice"].disable();
    }

    if(Item.Lot){
      console.log("Lot");
      this.NewInspectionForm.controls["Lot"].enable();
      this.NewInspectionForm.controls["Lot"].addValidators(Validators.required);
      if(Item.LotREBand){
        this.NewInspectionForm.controls["Lot"].addValidators(Validators.pattern(Item.LotRE.valueOf()));
      }
      this.NewInspectionForm.controls["Lot"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["Lot"].disable();
    }

    if(Item.PackingList){
      console.log("PackingList");
      this.NewInspectionForm.controls["PackingList"].enable();
      this.NewInspectionForm.controls["PackingList"].addValidators(Validators.required);
      if(Item.PackingListREBand){
        this.NewInspectionForm.controls["PackingList"].addValidators(Validators.pattern(Item.PackingListRE.valueOf()));
      }
      this.NewInspectionForm.controls["PackingList"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["PackingList"].disable();
    }

    if(Item.SerialNumber){
      console.log("SerialNumber");
      this.NewInspectionForm.controls["SerialNumber"].enable();
      this.NewInspectionForm.controls["SerialNumber"].addValidators(Validators.required);
      if(Item.SerialNumberREBand){
        this.NewInspectionForm.controls["SerialNumber"].addValidators(Validators.pattern(Item.SerialNumberRE.valueOf()));
      }
      this.NewInspectionForm.controls["SerialNumber"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["SerialNumber"].disable();
    }

    if(Item.PurchaseOrder){
      console.log("PurchaseORder");
      this.NewInspectionForm.controls["PurchaseOrder"].enable();
      this.NewInspectionForm.controls["PurchaseOrder"].addValidators(Validators.required);
      if(Item.PurchaseOrderREBand){
        this.NewInspectionForm.controls["PurchaseOrder"].addValidators(Validators.pattern(Item.PurchaseOrderRE.valueOf()));
      }
      this.NewInspectionForm.controls["PurchaseOrder"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["PurchaseOrder"].disable();
    }

    if(Item.ExpirationDate){
      console.log("ExpirationDate");
      this.NewInspectionForm.controls["ExpirationDate"].enable();
      this.NewInspectionForm.controls["ExpirationDate"].addValidators(Validators.required);

      this.NewInspectionForm.controls["ExpirationDate"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["ExpirationDate"].disable();
    }

    if(Item.ManufactureDate){
      console.log("ManufactureDate");
      this.NewInspectionForm.controls["ManufactureDate"].enable();
      this.NewInspectionForm.controls["ManufactureDate"].addValidators(Validators.required);

      this.NewInspectionForm.controls["ManufactureDate"].updateValueAndValidity();
    }else{
      this.NewInspectionForm.controls["ManufactureDate"].disable();
    }

    if(Item.Origin){
      console.log("Origin");
      this.NewInspectionForm.controls["Origin"].enable();
    }else{
      this.NewInspectionForm.controls["Origin"].disable();
    }

    if(Item.Destination){
      console.log("Destination");
      this.NewInspectionForm.controls["Destination"].enable();
    }else{
      this.NewInspectionForm.controls["Destination"].disable();
    }

    if(Item.UnitOfMeasurement === "Pallet"){
      this.NewInspectionForm.controls["BoxesQuantity"].disable();
      this.NewInspectionForm.controls["PartsQuantity"].disable();
      this.NewInspectionForm.controls["UserPalletNumber"].enable();
      this.NewInspectionForm.controls["PalletQRCode"].enable()
      this.NewInspectionForm.controls["UserPalletNumber"].addValidators(Validators.required);
      this.NewInspectionForm.controls["UserPalletNumber"].updateValueAndValidity();
      this.NewInspectionForm.controls["Container"].enable();
      this.NewInspectionForm.controls["Container"].addValidators(Validators.required);
      this.NewInspectionForm.controls["Container"].updateValueAndValidity();
      this.NewInspectionForm.patchValue({
        TotalQuantity:1
      })
    }else if(Item.UnitOfMeasurement === "Box"){
      this.NewInspectionForm.controls["BoxesQuantity"].enable();
      this.NewInspectionForm.controls["BoxesQuantity"].addValidators(Validators.required);
      this.NewInspectionForm.controls["BoxesQuantity"].updateValueAndValidity();

      this.NewInspectionForm.controls["PartsQuantity"].disable();
    }else if(Item.UnitOfMeasurement === "RAN"){
      this.NewInspectionForm.controls["BoxesQuantity"].enable();
      this.NewInspectionForm.patchValue({
        BoxesQuantity:1
      });
      this.NewInspectionForm.controls["PartsQuantity"].disable();
    }else{
      this.NewInspectionForm.controls["BoxesQuantity"].enable();
      this.NewInspectionForm.controls["BoxesQuantity"].addValidators(Validators.required);
      this.NewInspectionForm.controls["BoxesQuantity"].updateValueAndValidity();

      this.NewInspectionForm.controls["PartsQuantity"].enable();
      this.NewInspectionForm.controls["PartsQuantity"].addValidators(Validators.required);
      this.NewInspectionForm.controls["PartsQuantity"].updateValueAndValidity();
    }

    this.NewInspectionForm.patchValue({
      UnitOfMeasurement: Item.UnitOfMeasurement.valueOf()
    })
    this.NewInspectionForm.controls["TotalQuantity"].enable();
  }

  AllInspectionItemsAreInspected():Boolean{
    for(let i=0;i<this.InspectionItems.length;i++){
      if(this.InspectionItems[i].Status === "Selected For Inspection"){
        return false;
      }
    }
    return true;
  }


  // ResetToInitialState(){
    
  //   this.NewInspectionForm.controls["EAN"].enable();
  //   this.NewInspectionForm.controls["UnitOfMeasurement"].enable();
  //   this.NewInspectionForm.controls["PartNumber"].enable();
  //   this.NewInspectionForm.controls["SNP"].enable();

  //   this.NewInspectionForm.controls["TotalQuantity"].disable();
  //   this.NewInspectionForm.controls["Container"].disable();
  //   this.NewInspectionForm.controls["TareWeight"].disable();
  //   this.NewInspectionForm.controls["InitWeight"].disable();
  //   this.NewInspectionForm.controls["FinalWeight"].disable();
  //   this.NewInspectionForm.controls["UserPalletNumber"].disable();
  //   this.NewInspectionForm.controls["SKU"].disable();
  //   this.NewInspectionForm.controls["RAN"].disable();
  //   this.NewInspectionForm.controls["Description"].disable();
  //   this.NewInspectionForm.controls["Invoice"].disable();
  //   this.NewInspectionForm.controls["Lot"].disable();
  //   this.NewInspectionForm.controls["PackingList"].disable();
  //   this.NewInspectionForm.controls["SerialNumber"].disable();
  //   this.NewInspectionForm.controls["Origin"].disable();
  //   this.NewInspectionForm.controls["Destination"].disable();
  //   this.NewInspectionForm.controls["ExpirationDate"].disable();
  //   this.NewInspectionForm.controls["ManufactureDate"].disable();
  //   this.NewInspectionForm.controls["PurchaseOrder"].disable();
  //   this.NewInspectionForm.controls["PartsQuantity"].disable();
  //   this.NewInspectionForm.controls["BoxesQuantity"].disable();

  //   this.NewInspectionForm.controls["Description"].reset();
  //   this.NewInspectionForm.controls["Invoice"].reset();
  //   this.NewInspectionForm.controls["Lot"].reset();
  //   this.NewInspectionForm.controls["PackingList"].reset();
  //   this.NewInspectionForm.controls["SerialNumber"].reset();
  //   this.NewInspectionForm.controls["Origin"].reset();
  //   this.NewInspectionForm.controls["Destination"].reset();
  //   this.NewInspectionForm.controls["ExpirationDate"].reset();
  //   this.NewInspectionForm.controls["ManufactureDate"].reset();
  //   this.NewInspectionForm.controls["PurchaseOrder"].reset();
  //   this.NewInspectionForm.controls["PartsQuantity"].reset();
  //   this.NewInspectionForm.controls["BoxesQuantity"].reset();
  // }

  // FormatingDate(Date:String):String{
  //   let AuxDate:String[], NewFormatDate:String

  //   if(Date === "N/A"){
  //     NewFormatDate = "N/A";
  //   }else{
  //     AuxDate = Date.split(/-/);
  //     NewFormatDate = AuxDate[2]+"/"+AuxDate[1]+"/"+AuxDate[0];
  //   }

  //   return NewFormatDate;
  // }

  FormatingDate2(Date:Date){

    let result;

    if(Date !== null){
      let AuxDate = Date.toISOString().split(/T/)[0].split(/-/); 
      result = AuxDate[2]+"/"+AuxDate[1]+"/"+AuxDate[0];
    }else{
      result ="N/A";
    }

    return result;
  }

  SetShipmentPlanTemp(){
    this.InspectionDetails.forEach((element)=>{
      element.InspectedQuantity = element.PickedQuantity;
    });

    console.log("Test: ",this.InspectionDetails);
    this.EndInspection();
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

  EndInspection(){
    this.ErrorCounter = 0;

    this.InspectionDetails.forEach((element)=>{
      if(element.InspectedQuantity === 0){
        element.InspectedQuantity = element.PickedQuantity;
      }
      this.ShipmentsPlan.push({
        ShipmentPlanFolio:this.ShipmentPlanFolio,
        InspectionFolio:element.InspectionFolio,
        ScheduledDeliveryDate:new Date (element.DeliveryDate.valueOf()),
        RelatedInventory:element.RelatedInventory,
        DeliveryDate:"",
        ShipmentPlanName: element.InspectionName,
        ItemCode:element.ItemCode,
        Location:"Shipment",
        Warehouse:this.Warehouse,
        Customer:this.Customer.ShortName,
        SKU:element.SKU,
        EAN:element.EAN,
        RAN:element.RAN,
        Description:element.Description,
        PartNumber:element.PartNumber,
        Equivalent:element.Equivalent,
        SNP:element.SNP,
        Invoice:element.Invoice,
        Lot:element.Lot,
        PackingList:element.PackingList,
        SerialNumber:element.SerialNumber,
        Origin:element.Origin,
        Destination:element.Destination,
        ExpirationDate:element.ExpirationDate,
        ManufatureDate:element.ManufatureDate,
        Weight:element.Weight,
        WeightUnit:element.WeightUnit,
        PurchaseOrder:element.PurchaseOrder,
        CustomerPO:element.CustomerPO,
        Quantity:element.InspectedQuantity,
        CustomerReference:(element.Customer === "RABBIT" ? element.CustomerReference : element.Status),
        UserEmployee_ID:this.User.Employee_ID,
        PalletFolio:element.PalletFolio,
        PalletNumber:element.PalletNumber,
        UserPalletNumber:element.UserPalletNumber,
        JOB:element.JOB,
        CDN:element.CDN,
        UnitOfMeasurement:element.UnitOfMeasurement,
        Grade: element.Grade,
        Load: element.Load,
        SlitWidth: element.SlitWidth,
        SlitWidthUnit: element.SlitWidthUnit,
        Status:"Active",
        Week:moment(element.InspectionDate).week(),
        Year: moment(element.InspectionDate).year()
      })
    });

    console.log("Shipment Plan: ",this.ShipmentsPlan);

    this.ShipmentsPlanService.CreateNewShipmentPlan(this.ShipmentsPlan,this.InspectionFolio,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se creo correctamente el registro de Plan de Embarque","success").then((result)=>{
          if(result.isConfirmed){
            this.router.navigate(["Inspection/InspectionList"])
          }
        });
      },error:(err)=>{
        Swal.fire("Error","Algo impide crear el registro de Plan de Embarque","error");
      }
    });

    // this.RequirementsService.UpdateRequirementStatus(this.InspectionFolio,"Inspected","Shipp",this.Token).subscribe({
    //   next:(resp)=>{
    //     this.ShipmentsPlanService.CreateShipmentPlan(this.ShipmentsPlan,this.Token).subscribe({
    //       next:()=>{
    //         Swal.fire("Notificación","Se creo el registro de ruta en espera de salida","info");
    //       },error:(err)=>{
    //         Swal.fire("Error","Algo impide el procesamiento de la información","error");
    //       }
    //     });
    //   },error:(err)=>{
    //     Swal.fire("Error","Algo impide actualizar el requerimiento","error");
    //   }
    // });
  }

  VerifyItem(InspectionItem:Inspection){
    InspectionItem.CustomerReference = "true";
    this.CommentBand = false;
    let QtyBand = true, ExpBand = true;
    if(InspectionItem.ExpirationDate !== null){
      if((InspectionItem.ExpirationDate.toString().split(/T/)[0]) !== InspectionItem.InspectedExpirationDate){
        ExpBand = false;
      }
    }
    
    if(InspectionItem.PickedQuantity !== InspectionItem.InspectedQuantity){
      QtyBand = false;
    }

    if(QtyBand && ExpBand){
      InspectionItem.Status = "Inspected";
      InspectionItem.Comment = "OK";
    }else if(!QtyBand && ExpBand){
      InspectionItem.Status = "Incorrect Inspection"
      InspectionItem.Comment = "Cantidad";
    }else if(QtyBand && !ExpBand){
      InspectionItem.Status = "Incorrect Inspection"
      InspectionItem.Comment = "Expiración"
    }else if(!QtyBand && !ExpBand){
      InspectionItem.Status = "Incorrect Inspection"
      InspectionItem.Comment = "Ambos"
    }
  }

  VerifyPallet(InspectionItem:Inspection){
    InspectionItem.CustomerReference = "true";
    InspectionItem.InspectedPalletFolio = InspectionItem.InspectedPalletFolio.toUpperCase();
    let ExistInInspectionBand = true, ExistInInventoryBand = true;
    if(InspectionItem.PalletFolio !== InspectionItem.InspectedPalletFolio){
      ExistInInspectionBand = false;
      Swal.fire("Advertencia","El folio ingresado no corresponde a este registro","warning");
      InspectionItem.CustomerReference = "false";
      InspectionItem.Status = "Selected For Inspection";
      return;
    }

    let Filter = {Warehouse:this.Warehouse,Customer:this.Customer.ShortName,PalletFolio:InspectionItem.InspectedPalletFolio,Location:"Reserved"};

    this.InventorysService.GetReservedInventoryByPallet(Filter,this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          this.PalletInventory = resp.data;
          console.log("Pallet Inventory: ",this.PalletInventory);
          if(this.PalletInventory.length === 1){
            console.log("Length 1");
            if(InspectionItem.PalletFolio !== this.PalletInventory[0].PalletFolio){
              ExistInInventoryBand = false;
            }

            if(ExistInInspectionBand && ExistInInventoryBand){
              InspectionItem.Status = "Inspected";
              InspectionItem.Comment = "OK";
            }else if(!ExistInInspectionBand && ExistInInventoryBand){
              InspectionItem.Status = "Incorrect Inspection";
              InspectionItem.Comment = "Inspección";
            }else if(ExistInInspectionBand && !ExistInInventoryBand){
              InspectionItem.Status = "Incorrect Inspection";
              InspectionItem.Comment = "Inventario";
            }else if(!ExistInInspectionBand && !ExistInInventoryBand){
              InspectionItem.Status = "Incorrect Inspection";
              InspectionItem.Comment = "Ambos";
            }
          }else if(this.PalletInventory.length>1){
            console.log("Length > 1");
            for(let i=0;i<this.InspectionItems.length;i++){
              if(this.InspectionItems[i].PalletFolio === InspectionItem.InspectedPalletFolio){
                this.InspectionItems[i].CustomerReference = "true";
                this.InspectionItems[i].Status = "Inspected";
                this.InspectionItems[i].Comment = "OK";
              }
            }
          }
        }else{
          Swal.fire("Error","No se encontro ningun registro de Inventario para la pallet ingresada","error");
          InspectionItem.CustomerReference = "false";
          InspectionItem.Status = "Selected For Inspection";
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide procesar la solicitud","error");
      }
    })

  }

  ValidateInspection(){
    let InspectionErrorBand=false;
    this.InspectionItems.forEach((element)=>{
      if(element.Status !== "Inspected"){
        InspectionErrorBand = true;
        element.CustomerReference = "false";
        element.Status = "Selected For Inspection";
      }
    });

    if(InspectionErrorBand){
      this.ErrorCounter++;
      this.CommentBand=true;
      Swal.fire("Advertencia",`Existen errores en la inspección revise la condicion, ${this.ErrorCounter}/3 intentos`,"warning");
    }else{
      this.ErrorCounter = 0;
      Swal.fire("Notificación","La inspección es correcta, ya puede terminarla","success");
      this.EndInspectionBand = true;
    }

    if(this.ErrorCounter >= 3){
      Swal.fire("Notificación","Se llego al limite máximo de 3 intentos para realizar la inspección, se dará salida a las cantidades aqui descritas","error");
      // this.EndInspection();
      this.router.navigate(["Inspection/InspectionList"]);
    }
  }
}
