import { Component, inject, OnInit } from '@angular/core';
import { CustomerService } from '../../customer/Services/customer.service.js';
import { Customer } from '../../customer/Interfaces/customer';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { User } from '../../shared/Interfaces/user.js';
import moment from 'moment';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CatalogService } from '../../catalog/Services/catalog.service.js';
import { CatalogItems } from '../../catalog/Interfaces/catalog.js';
import { ConversionService } from '../../shared/Services/conversion.service.js';
import { Inbound } from '../Interfaces/inbound.js';
import { InboundService } from '../Services/inbound.service.js';
import { LabelPallet } from '../Interfaces/inbound-pallet-in.js';
import { PDFMakeService } from '../../shared/Services/pdfmake.service.js';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel.js';

@Component({
  selector: 'app-new-inbound',
  standalone: false,
  templateUrl: './new-inbound.component.html',
  styleUrl: './new-inbound.component.css'
})
export class NewInboundComponent implements OnInit{

  private InboundsService = inject(InboundService);
  private CustomersService = inject(CustomerService);
  private CatalogsService = inject(CatalogService);
  private ConversionsService = inject(ConversionService);
  private PDFMakeServices = inject(PDFMakeService);

  private router = inject(Router);

  busqueda:any;
  pages:number=1;
  itemsPerPage:number=20;

  PaletNumber:number = 1;
  PaletFolioNumber:number = 1;

  NewInboundForm = new FormGroup({
    InboundDate: new FormControl(moment().format('YYYY-MM-DD')),
    InboundFolio: new FormControl(''),
    Container: new FormControl('',Validators.required),
    SKU: new FormControl({value:0, disabled:true}),
    EAN: new FormControl({value:'', disabled:true}),
    RAN: new FormControl({value:'', disabled:true}),
    PartNumber: new FormControl({value:'', disabled:true}),
    Equivalent:new FormControl(""),
    Description: new FormControl({value:'', disabled:true}),
    PalletFolio: new FormControl(''),
    PalletNumber: new FormControl({value:String(this.PaletNumber),disabled:true}),
    SNP: new FormControl(0),
    Invoice: new FormControl({value:'', disabled:true}),
    Lot: new FormControl({value:'', disabled:true}),
    PackingList: new FormControl({value:'', disabled:true}),
    SerialNumber: new FormControl({value:'', disabled:true}),
    Origin: new FormControl({value:'', disabled:true}),
    Destination: new FormControl({value:'', disabled:true}),
    InitWeightUnit: new FormControl({value:'kg', disabled:true}),
    InitWeight: new FormControl({value:0, disabled:true}),
    FinalWeightUnit: new FormControl({value:'kg', disabled:true}),
    FinalWeight: new FormControl({value:0, disabled:true}),
    TareWeight: new FormControl({value:0, disabled:true}),
    ExpirationDate: new FormControl({value:'', disabled:true}),
    ManufatureDate: new FormControl({value:'', disabled:true}),
    PurchaseOrder: new FormControl({value:'', disabled:true}),
    QuantityUnit: new FormControl(''),
    PartsQuantity: new FormControl({value:0, disabled:true}),
    BoxesQuantity: new FormControl({value:0, disabled:true}),
    TotalQuantity: new FormControl(0),
    InboundComment: new FormControl({value:'', disabled:true}),
    Code: new FormControl(0),
    Status: new FormControl({value:'', disabled:true},Validators.required),
    JOB: new FormControl({value:'', disabled:true}),
    CDN: new FormControl({value:'', disabled:true}),
    ItemComment: new FormControl({value: "", disabled: true}),
    itemsPerPage: new FormControl(20),
    Load: new FormControl(""),
    Grade: new FormControl(""),
    SlitWidth: new FormControl(0),
    SlitWidthUnit: new FormControl(""),
    IMMEXValidity: new FormControl("")
  });

  NewItemForm = new FormGroup({
    SKU: new FormControl(-1),
    EAN: new FormControl({value:'', disabled:true}),
    Description: new FormControl({value:'', disabled:true}),
    PartNumber: new FormControl({value:'', disabled:true}),
    Equivalent: new FormControl({value:'', disabled:true}),
    UnitOfMeasurement: new FormControl('',Validators.required),
    SNP: new FormControl(0,[Validators.required,Validators.min(1)]),
    ExpirationDate: new FormControl(false),
    ExpirationDateAlert: new FormControl({value:0, disabled:true}),
    ItemBlockingByExpiration: new FormControl({value:0, disabled:true}),
    ManufactureDate: new FormControl(false),
    Weight: new FormControl(false),
    WeightUnit: new FormControl({value:'', disabled:true}),
    TareWeight: new FormControl({value:0, disabled:true}),
    IMMEX: new FormControl(false),
    Lot: new FormControl(false),
    Invoice: new FormControl(false),
    PurchaseOrder:new FormControl(false),
    PackingList:new FormControl(false),
    SerialNumber:new FormControl(false),
    Origin:new FormControl(false),
    Destination:new FormControl(false),
    RAN:new FormControl(false),
    Repack:new FormControl({value:false,disabled:true}),
    JOB: new FormControl(false),
    CDN: new FormControl(false),
    Status: new FormControl('Active'),
    Customer: new FormControl(''),
    Code: new FormControl(0,Validators.required),
    // LotRE: new FormControl({value:'', disabled:true}),
    // InvoiceRE: new FormControl({value:'', disabled:true}),
    // PurchaseOrderRE:new FormControl({value:'', disabled:true}),
    // PackingListRE:new FormControl({value:'', disabled:true}),
    // SerialNumberRE:new FormControl({value:'', disabled:true}),
    // RANRE:new FormControl({value:'', disabled:true}),
    // LotREBand: new FormControl(false),
    // InvoiceREBand: new FormControl(false),
    // PurchaseOrderREBand: new FormControl(false),
    // PackingListREBand: new FormControl(false),
    // SerialNumberREBand: new FormControl(false),
    // RANREBand: new FormControl(false),
    Category: new FormControl('B',Validators.required),
    Classification: new FormControl({value:'', disabled:true}),
    SlitWidth: new FormControl({value:0, disabled:true}),
    SlitWidthUnit:new FormControl({value:'', disabled:true})
  })

  TareSelecte:Boolean=false;
  SKUSelecte:Boolean=false;
  EANSelecte:Boolean=false;
  DescriptionSelecte:Boolean=false;
  PartNumberSelecte:Boolean=false;
  EquivalentSelecte:Boolean=false;
  MinSelecte:Boolean=false;
  MaxSelecte:Boolean=false;

  // RegExpSelect:Boolean[]=[false,false,false,false,false,false];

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
  Items:CatalogItems[] = [];
  SelectedItem:CatalogItems = {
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
  NewCatalogItems:CatalogItems[] = [];
  VariousItemsBand:Boolean = false;

  NewInbounds:Inbound[] = [];
  InboundsToSave:Inbound[] = [];
  OneInbound:Inbound = {
    _id:"",
    InboundDate: "",
    InboundFolio: "",
    ASNFolio:"",
    ShipmentPlanFolio:"",
    Container: "",
    PalletFolio: "",
    ItemCode: 0,
    SKU: 0,
    EAN: "",
    RAN: "",
    PartNumber: "",
    Equivalent: "",
    UnitOfMeasurement:"",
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
    InitWeight: 0,
    InitWeightUnit: "",
    FinalWeight: 0,
    FinalWeightUnit: "",
    TareWeight:0,
    ExpirationDate: "",
    ManufatureDate: "",
    ExpirationDateAlert: 0,
    ItemBlockingByExpiration: 0,
    PurchaseOrder: "",
    Status: "",
    BoxesQuantity: 0,
    PartsQuantity: 0,
    TotalQuantity: 0,
    InboundComment: "",
    ItemComment:"",
    Warehouse:"",
    Customer: "",
    UserEmployee_ID: 0,
    RegistrationDateAndTime: "",
    IMMEX:false,
    IMMEXValidity:"",
    JOB:'',
    CDN:'',
    Grade:"",
    Load:"",
    SlitWidth:0,
    SlitWidthUnit:"",
    Type:0
  }

  DefaultInbound:Inbound = {
    _id:"",
    InboundDate: "",
    InboundFolio: "",
    ASNFolio:"",
    ShipmentPlanFolio:"",
    Container: "",
    PalletFolio: "",
    ItemCode: 0,
    SKU: 0,
    EAN: "",
    RAN: "",
    PartNumber: "",
    Equivalent: "",
    UnitOfMeasurement:"",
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
    InitWeight: 0,
    InitWeightUnit: "",
    FinalWeight: 0,
    FinalWeightUnit: "",
    TareWeight:0,
    ExpirationDate: "",
    ManufatureDate: "",
    ExpirationDateAlert: 0,
    ItemBlockingByExpiration: 0,
    PurchaseOrder: "",
    Status: "",
    BoxesQuantity: 0,
    PartsQuantity: 0,
    TotalQuantity: 0,
    InboundComment: "",
    ItemComment:"",
    Warehouse:"",
    Customer: "",
    UserEmployee_ID: 0,
    RegistrationDateAndTime: "",
    IMMEX:false,
    IMMEXValidity:"",
    JOB:'',
    CDN:'',
    Grade:"",
    Load:"",
    SlitWidth:0,
    SlitWidthUnit:"",
    Type:0
  }

  NewItem:CatalogItems = {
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

  NewItemBand:Boolean = false;

  Labels:LabelPallet[] = [];

  InitialFormValue:any;

  InventoryFilter:[{}] = [{}];

  Settings:Boolean[] = [];
  SettingsFlag:Boolean = true;

  QuantityOfRegisters:number = 0;
  EndInbBtn:Boolean = false;
  InboundContinueBand:Boolean = false;

  ngOnInit(): void {
    this.NewInboundForm.patchValue({
      InboundDate: moment().format('YYYY-MM-DD')
    })

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : "";

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : "";

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxWarehouseName = sessionStorage.getItem("Warehouse");
    this.WarehouseName = AuxWarehouseName ? AuxWarehouseName : "";

    let AuxInboundContinueBand = sessionStorage.getItem("InboundContinueBand");
    this.InboundContinueBand = AuxInboundContinueBand === 'true' ? true : false;

    this.GetOneCustomer();
  }

  GoBack(){
    sessionStorage.removeItem("InboundFolio");
    if(!this.EndInbBtn && this.QuantityOfRegisters > 0 && this.QuantityOfRegisters < 10){
      Swal.fire({
        title:"Advertencia",
        text:"No se almacenarán los utlimos "+ this.QuantityOfRegisters+" registros, ¿decea almacenar estos registros?",
        icon:"question",
        showCancelButton:true,
        cancelButtonText: "No",
        confirmButtonText:"Si"
      }).then((result)=>{
        if(result.isConfirmed){
          this.EndInboundButton();
        }else{
          this.router.navigate(['Inbound/InboundList']);
        }
      })
    }else{
      this.router.navigate(['Inbound/InboundList']);
    }
    
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        if(!this.InboundContinueBand){
          if(this.Customer.ShortName === "MOLITEC"){
            sessionStorage.setItem('InboundFolio',"I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4))
            this.NewInboundForm.patchValue({
              InboundFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4),
              PalletFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4) + "-" + this.PaletFolioNumber
            });
          }else{
            sessionStorage.setItem('InboundFolio',"I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
            this.NewInboundForm.patchValue({
              InboundFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3),
              PalletFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3) + "-" + this.PaletFolioNumber
            });
          }
          this.InitialFormValue = this.NewInboundForm.value;
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error");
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

  GetItemFromCatalogBySKU(){
    this.CatalogsService.GetMaterialsOrProductsCatalogBySKU(this.Customer.ShortName,Number(this.NewInboundForm.value.SKU),this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Error","No se encontro ningun Item del Catálogo con el SKU indicado","warning");
        }else if(resp.status === 200 && resp.data.length===1){
          this.Item = resp.data[0];
          this.AddValidatorsToForm(this.Item);
        }else if(resp.status === 200 && resp.data.length>1){
          Swal.fire("Advertencia","El SKU ingresado arrojo mas de un resultado, seleccione el correcto","warning");
          this.VariousItemsBand=true;
          this.Items = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener un resultado","error");
      }
    })
  }

  GetItemFromCatalogByEAN(){
    console.log("EAN: ",this.NewInboundForm.value.EAN === "");
    if(this.NewInboundForm.controls["EAN"].disabled || this.NewInboundForm.value.EAN === ""){

      let AuxInboundFolio = sessionStorage.getItem('InboundFolio');
      let InboundFolio = AuxInboundFolio ? AuxInboundFolio : "";

      this.Item = {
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

      this.ResetToInitialState();
      this.Settings=[];
      this.SettingsFlag=true;
      let AuxFormDate = String(this.NewInboundForm.value.InboundDate);
      this.NewInboundForm.patchValue({
        InboundDate: AuxFormDate,
        InboundFolio: InboundFolio,
        Container: String(this.NewInbounds[0].Container),
        SKU: 0,
        EAN: '',
        RAN: '',
        PartNumber: '',
        Description: '',
        PalletFolio: InboundFolio +'-'+ this.PaletFolioNumber,
        PalletNumber: String(this.PaletNumber),
        SNP: 0,
        Invoice: '',
        Lot: '',
        PackingList: '',
        SerialNumber: '',
        Origin: '',
        Destination: '',
        InitWeightUnit: 'kg',
        InitWeight: 0,
        FinalWeightUnit: 'kg',
        FinalWeight: 0,
        ExpirationDate: '',
        ManufatureDate: '',
        PurchaseOrder: '',
        QuantityUnit: '',
        PartsQuantity: 0,
        BoxesQuantity: 0,
        InboundComment: '',
        Code: 0,
        Status: '',
        JOB:"",
        CDN:""
      });

      return;
    }

    this.CatalogsService.GetMaterialsOrProductsCatalogByEAN(this.Customer.ShortName,String(this.NewInboundForm.value.EAN),this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire({
            title:"Error",
            text:"No se encontro ningun Item del Catálogo con el EAN indicado, ¿desea registrarlo?",
            icon:"warning",
            showCancelButton:true,
            cancelButtonText:"No Añadir",
            confirmButtonText:"Añadir"
          }).then((result) =>{
            if(result.isConfirmed){
              this.CatalogsService.GetUniqueCode(this.Token).subscribe({
                next:(resp)=>{
                  if(resp.status === 200){
                    this.NewItemForm.reset({
                      SKU:0,
                      EAN:this.NewInboundForm.value.EAN,
                      Description:"",
                      PartNumber:"",
                      Equivalent:"",
                      UnitOfMeasurement:(this.Customer.ShortName === "RABBIT" ? 'Piece' : ''),
                      SNP:0,
                      ExpirationDate:false,
                      ExpirationDateAlert:0,
                      ItemBlockingByExpiration:0,
                      ManufactureDate:false,
                      Weight:false,
                      WeightUnit:"",
                      TareWeight:0,
                      IMMEX:false,
                      Lot:false,
                      Invoice:false,
                      PurchaseOrder:false,
                      PackingList:false,
                      SerialNumber:false,
                      Origin:false,
                      Destination:false,
                      RAN:false,
                      Repack:false,
                      JOB:false,
                      CDN:false,
                      Status:"Active",
                      Customer: this.Customer.ShortName.valueOf(),
                      Code: resp.data.valueOf(),
                      // LotRE:"",
                      // InvoiceRE:"",
                      // PurchaseOrderRE:"",
                      // PackingListRE:"",
                      // SerialNumberRE:"",
                      // RANRE:"",
                      // LotREBand:false,
                      // InvoiceREBand:false,
                      // PurchaseOrderREBand:false,
                      // PackingListREBand:false,
                      // SerialNumberREBand:false,
                      // RANREBand:false,
                      Category:"B",
                      Classification:"",
                      SlitWidth:0,
                      SlitWidthUnit:""
                    });
                    this.NewItemForm.controls["EAN"].enable();
                    this.EANSelecte = true;

                    this.NewItemForm.controls["SKU"].disable();
                    this.SKUSelecte = false;

                    this.NewItemForm.controls["Classification"].enable();
                    this.NewItemForm.controls["Classification"].addValidators(Validators.required);

                    if(this.Customer.ShortName === "RABBIT"){
                      this.NewItemForm.controls["Description"].enable();
                      this.NewItemForm.controls["Description"].addValidators(Validators.required);
                      this.NewItemForm.controls["Description"].updateValueAndValidity();
                    }

                    this.NewItemForm.controls["EAN"].updateValueAndValidity();
                    this.NewItemForm.controls["SKU"].updateValueAndValidity();
                    this.NewItemForm.controls["Classification"].updateValueAndValidity();
                  }else if(resp.status === 204){
                    Swal.fire("Advertencia",resp.message.valueOf(),"error");
                  }
                },error:(err)=>{
                  console.log(err);
                  Swal.fire("Error","Algo salio mal","error");
                }
              })
              // this.NewItemForm.reset({EAN: this.NewInboundForm.value.EAN,PartNumber: "",Description: "",SNP:0,ExpirationDate:false,Category:"B"});
              // this.NewItemForm.patchValue({EAN: this.NewInboundForm.value.EAN});
              this.NewItemBand=true;
            }
          });  
        }else if(resp.status === 200 && resp.data.length===1){
          this.Item = resp.data[0];
          Swal.fire({
            title:"Notificación",
            text:`¿Los datos del Item son correctos?, SKU: ${this.Item.SKU}, EAN: ${this.Item.EAN}, Descripción: ${this.Item.Description}, SNP: ${this.Item.SNP}`,
            icon:"warning",
            showDenyButton:true,
            denyButtonText:"No",
            confirmButtonText:"Si"
          }).then((result) =>{
            if(result.isConfirmed){
              console.log("Item: ",this.Item);
              this.AddValidatorsToForm(this.Item);
            }else if(result.isDenied){
              this.CatalogsService.GetUniqueCode(this.Token).subscribe({
                next:(resp)=>{
                  if(resp.status === 200){
                    this.NewItemForm.reset({
                      Code: resp.data.valueOf(),
                      EAN: String(this.Item.EAN),
                      PartNumber: String(this.Item.Description),
                      Description:"",
                      SNP:0,
                      ExpirationDate:false,
                      Category: String(this.Item.Category)
                    })
                  }else if(resp.status === 204){
                    Swal.fire("Advertencia",resp.message.valueOf(),"error");
                  }
                },error:(err)=>{
                  console.log(err);
                  Swal.fire("Error","Algo salio mal","error");
                }
              })
              // this.NewItemForm.reset({EAN: String(this.Item.EAN), Description: String(this.Item.Description),SNP:0,ExpirationDate:false,Category:String(this.Item.Category)});
              // this.NewItemForm.patchValue({EAN: String(this.Item.EAN), Description: String(this.Item.Description),Category:String(this.Item.Category)});
              this.NewItemBand=true;
            }
          });
        }else if(resp.status === 200 && resp.data.length>1){
          Swal.fire("Advertencia","El EAN ingresado arrojo mas de un resultado, seleccione el correcto","warning");
          this.VariousItemsBand=true;
          this.Items = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener un resultado","error");
      }
    });
  }

  GetItemFromCatalogByPartNumber(){
    if(this.NewInboundForm.controls["PartNumber"].disabled || this.NewInboundForm.value.PartNumber === ""){

      let AuxInboundFolio = sessionStorage.getItem('InboundFolio');
      let InboundFolio = AuxInboundFolio ? AuxInboundFolio : "";

      this.Item = {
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

      this.ResetToInitialState();
      this.Settings=[];
      this.SettingsFlag=true;
      let AuxFormDate = String(this.NewInboundForm.value.InboundDate);
      this.NewInboundForm.patchValue({
        InboundDate: AuxFormDate,
        InboundFolio: InboundFolio,
        Container: String(this.NewInbounds[0].Container),
        SKU: 0,
        EAN: '',
        RAN: '',
        PartNumber: '',
        Description: '',
        PalletFolio: InboundFolio +'-'+ this.PaletFolioNumber,
        PalletNumber: String(this.PaletNumber),
        SNP: 0,
        Invoice: '',
        Lot: '',
        PackingList: '',
        SerialNumber: '',
        Origin: '',
        Destination: '',
        InitWeightUnit: 'kg',
        InitWeight: 0,
        FinalWeightUnit: 'kg',
        FinalWeight: 0,
        ExpirationDate: '',
        ManufatureDate: '',
        PurchaseOrder: '',
        QuantityUnit: '',
        PartsQuantity: 0,
        BoxesQuantity: 0,
        InboundComment: '',
        Code: 0,
        Status: '',
        JOB:"",
        CDN:""
      });

      return;
    }

    this.CatalogsService.GetMaterialsOrProductsCatalogByPartNumber(this.Customer.ShortName,String(this.NewInboundForm.value.PartNumber),this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire({
            title:"Error",
            text:"No se encontro ningun Item del Catálogo con el N°. de Parte indicado, ¿desea registrarlo?",
            icon:"warning",
            showCancelButton:true,
            cancelButtonText:"No Añadir",
            confirmButtonText:"Añadir"
          }).then((result) =>{
            if(result.isConfirmed){
              this.CatalogsService.GetUniqueCode(this.Token).subscribe({
                next:(resp)=>{
                  this.PartNumberSelecte = true;
                  if(resp.status === 200){
                    this.NewItemForm.reset({
                      SKU: (this.Customer.ShortName === "RABBIT" ? -1 : 0),
                      Code: resp.data.valueOf(),
                      PartNumber:this.NewInboundForm.value.PartNumber,
                      Description:"",
                      SNP:0,
                      ExpirationDate:false,
                      Category:"A"
                    });

                    this.NewItemForm.controls["PartNumber"].enable();
                    this.NewItemForm.controls["PartNumber"].addValidators(Validators.required);
                    this.NewItemForm.controls["PartNumber"].updateValueAndValidity();
                  }else if(resp.status === 204){
                    Swal.fire("Advertencia",resp.message.valueOf(),"error");
                  }
                },error:(err)=>{
                  console.log(err);
                  Swal.fire("Error","Algo salio mal","error");
                }
              })
              // this.NewItemForm.reset({EAN: "",PartNumber:this.NewInboundForm.value.PartNumber, Description: "",SNP:0,ExpirationDate:false,Category:"A"});
              // this.NewItemForm.patchValue({EAN: this.NewInboundForm.value.EAN});
              this.NewItemBand=true;
            }
          });
        }else if(resp.status === 200 && resp.data.length===1){
          this.Item = resp.data[0];
          Swal.fire({
            title:"Notificación",
            text:`¿Los datos del Item son correctos?, SKU: ${this.Item.SKU}, EAN: ${this.Item.EAN}, Descripción: ${this.Item.Description}, SNP: ${this.Item.SNP}`,
            icon:"warning",
            showDenyButton:true,
            denyButtonText:"No",
            confirmButtonText:"Si"
          }).then((result) =>{
            if(result.isConfirmed){
              console.log("Item: ",this.Item);
              this.AddValidatorsToForm(this.Item);
            }else if(result.isDenied){
              this.CatalogsService.GetUniqueCode(this.Token).subscribe({
                next:(resp)=>{
                  if(resp.status === 200){
                    this.NewItemForm.reset({
                      Code: resp.data.valueOf(),
                      EAN: String(this.Item.EAN),
                      PartNumber: String(this.Item.Description),
                      Description:"",
                      SNP:0,
                      ExpirationDate:false,
                      Category: String(this.Item.Category)
                    })
                  }else if(resp.status === 204){
                    Swal.fire("Advertencia",resp.message.valueOf(),"error");
                  }
                },error:(err)=>{
                  console.log(err);
                  Swal.fire("Error","Algo salio mal","error");
                }
              })
              // this.NewItemForm.reset({EAN: String(this.Item.EAN), Description: String(this.Item.Description),SNP:0,ExpirationDate:false,Category:String(this.Item.Category)});
              // this.NewItemForm.patchValue({EAN: String(this.Item.EAN), Description: String(this.Item.Description),Category:String(this.Item.Category)});
              this.NewItemBand=true;
            }
          });
        }else if(resp.status === 200 && resp.data.length>1){
          this.VariousItemsBand=true;
          this.Items = resp.data;
        }
      },error:(err)=>{
        console.log("Err: ",err);
        Swal.fire("Error","Algo impide obtener un resultado","error");
      }
    })
  }

  GetItemFromCatalogByCode(){
    this.CatalogsService.GetMaterialsOrProductsCatalogByCode(this.Customer.ShortName,Number(this.NewInboundForm.value.Code),this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Error","No se encontro ningun Item del Catálogo con el ID indicado","warning");
        }else if(resp.status === 200 && resp.data.length===1){
          this.Item = resp.data[0];
          this.AddValidatorsToForm(this.Item);
        }else if(resp.status === 200 && resp.data.length>1){
          this.VariousItemsBand=true;
          this.Items = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener un resultado","error");
      }
    });
  }

  SelecteOneItemForDetails(Item:CatalogItems){
    this.SelectedItem = Item;
  }

  SelecteOneItemForInbond(Item:CatalogItems){
    this.Item = Item;
    this.VariousItemsBand=false;
    this.AddValidatorsToForm(Item);
  }

  UpdateTotalParts(){
    this.NewInboundForm.patchValue({
      TotalQuantity: ((this.NewInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewInboundForm.value.BoxesQuantity))*this.Item.SNP.valueOf()) + Number(this.NewInboundForm.value.PartsQuantity)
    })
  }

  AddValidatorsToForm(Item:CatalogItems){
    this.Item = Item;
    
    this.NewInboundForm.patchValue({
      Code: Item.Code.valueOf(),
      SNP: Item.SNP.valueOf(),
      TareWeight: (Item.TareWeight===0 ||Item.TareWeight===null) ? 0 :Item.TareWeight.valueOf(),
      Equivalent: (Item.Equivalent === "" || Item.Equivalent === "N/A" ? "" : Item.Equivalent.valueOf()),
      Grade: (Item.Grade === "" || Item.Grade === "N/A" || Item.Grade === null || Item.Grade === undefined ? "" : Item.Grade.valueOf())
    });

    this.NewInboundForm.controls["TotalQuantity"].addValidators([Validators.required,Validators.min(1)]);

    if(Item.SKU){
      this.NewInboundForm.controls["SKU"].enable();
      this.NewInboundForm.controls["SKU"].addValidators(Validators.required);
      this.NewInboundForm.patchValue({
        SKU:Item.SKU.valueOf()
      });
      this.NewInboundForm.controls["SKU"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["SKU"].disable();
    }

    if(Item.EAN!==""){
      this.NewInboundForm.controls["EAN"].enable();
      this.NewInboundForm.controls["EAN"].addValidators(Validators.required);
      this.NewInboundForm.patchValue({
        EAN:Item.EAN.valueOf()
      });
      this.NewInboundForm.controls["EAN"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["EAN"].disable();
    }

    if(Item.RAN){
      this.NewInboundForm.controls["RAN"].enable();
      this.NewInboundForm.controls["RAN"].addValidators(Validators.required);
      if(Item.RANREBand){
        this.NewInboundForm.controls["RAN"].addValidators(Validators.pattern(Item.RANRE.valueOf()));
      }
      this.NewInboundForm.controls["RAN"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["RAN"].disable();
    }

    if(Item.JOB){
      this.NewInboundForm.controls["JOB"].enable();
      this.NewInboundForm.controls["JOB"].addValidators(Validators.required);

      this.NewInboundForm.controls["JOB"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["JOB"].disable();
    }

    if(Item.CDN){
      this.NewInboundForm.controls["CDN"].enable();
      this.NewInboundForm.controls["CDN"].addValidators(Validators.required);

      this.NewInboundForm.controls["CDN"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["CDN"].disable();
    }

    if(Item.PartNumber!==""){
      this.NewInboundForm.controls["PartNumber"].enable();
      this.NewInboundForm.controls["Equivalent"].enable();
      this.NewInboundForm.controls["PartNumber"].addValidators(Validators.required);
      this.NewInboundForm.patchValue({
        PartNumber:Item.PartNumber.valueOf(),
        Equivalent:Item.Equivalent.valueOf()
      });
      this.NewInboundForm.controls["PartNumber"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["PartNumber"].disable();
    }

    if(Item.Description!==""){
      this.NewInboundForm.controls["Description"].enable();
      this.NewInboundForm.controls["Description"].addValidators(Validators.required);
      this.NewInboundForm.patchValue({
        Description:Item.Description.valueOf()
      });

      this.NewInboundForm.controls["Description"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["Description"].disable();
    }

    if(Item.Invoice){
      this.NewInboundForm.controls["Invoice"].enable();
      this.NewInboundForm.controls["Invoice"].addValidators(Validators.required);
      if(Item.InvoiceREBand){
        this.NewInboundForm.controls["Invoice"].addValidators(Validators.pattern(Item.InvoiceRE.valueOf()));
      }
      this.NewInboundForm.controls["Invoice"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["Invoice"].disable();
    }

    if(Item.Lot){
      this.NewInboundForm.controls["Lot"].enable();
      this.NewInboundForm.controls["Lot"].addValidators(Validators.required);
      if(Item.LotREBand){
        this.NewInboundForm.controls["Lot"].addValidators(Validators.pattern(Item.LotRE.valueOf()));
      }
      this.NewInboundForm.controls["Lot"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["Lot"].disable();
    }

    if(Item.PackingList){
      this.NewInboundForm.controls["PackingList"].enable();
      this.NewInboundForm.controls["PackingList"].addValidators(Validators.required);
      if(Item.PackingListREBand){
        this.NewInboundForm.controls["PackingList"].addValidators(Validators.pattern(Item.PackingListRE.valueOf()));
      }
      this.NewInboundForm.controls["PackingList"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["PackingList"].disable();
    }

    if(Item.SerialNumber){
      this.NewInboundForm.controls["SerialNumber"].enable();
      this.NewInboundForm.controls["SerialNumber"].addValidators(Validators.required);
      if(Item.SerialNumberREBand){
        this.NewInboundForm.controls["SerialNumber"].addValidators(Validators.pattern(Item.SerialNumberRE.valueOf()));
      }
      this.NewInboundForm.controls["SerialNumber"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["SerialNumber"].disable();
    }

    if(Item.PurchaseOrder){
      this.NewInboundForm.controls["PurchaseOrder"].enable();
      this.NewInboundForm.controls["PurchaseOrder"].addValidators(Validators.required);
      if(Item.PurchaseOrderREBand){
        this.NewInboundForm.controls["PurchaseOrder"].addValidators(Validators.pattern(Item.PurchaseOrderRE.valueOf()));
      }
      this.NewInboundForm.controls["PurchaseOrder"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["PurchaseOrder"].disable();
    }

    if(Item.ExpirationDate){
      this.NewInboundForm.controls["ExpirationDate"].enable();
      this.NewInboundForm.controls["ExpirationDate"].addValidators(Validators.required);

      this.NewInboundForm.controls["ExpirationDate"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["ExpirationDate"].disable();
    }

    if(Item.ManufactureDate){
      this.NewInboundForm.controls["ManufatureDate"].enable();
      this.NewInboundForm.controls["ManufatureDate"].addValidators(Validators.required);

      this.NewInboundForm.controls["ManufatureDate"].updateValueAndValidity();
    }else{
      this.NewInboundForm.controls["ManufatureDate"].disable();
    }

    if(Item.Weight){
      this.NewInboundForm.controls["InitWeight"].enable();
      this.NewInboundForm.controls["InitWeightUnit"].enable();
      this.NewInboundForm.controls["FinalWeight"].enable();
      this.NewInboundForm.controls["FinalWeightUnit"].enable();
      Item.TareWeight.valueOf() > 0 ? this.NewInboundForm.controls["TareWeight"].enable() : "";
      this.NewInboundForm.controls["InitWeight"].addValidators([Validators.required,Validators.min(1)]);
      this.NewInboundForm.controls["InitWeight"].updateValueAndValidity();
      this.NewInboundForm.patchValue({
        InitWeightUnit: Item.WeightUnit.valueOf(),
        FinalWeightUnit: Item.WeightUnit.valueOf()
      });
    }else{
      this.NewInboundForm.controls["InitWeight"].disable();
      this.NewInboundForm.controls["InitWeightUnit"].disable();
      this.NewInboundForm.controls["FinalWeight"].disable();
      this.NewInboundForm.controls["FinalWeightUnit"].disable();
      this.NewInboundForm.controls["TareWeight"].disable();
    }

    if(Item.Origin){
      this.NewInboundForm.controls["Origin"].enable();
    }else{
      this.NewInboundForm.controls["Origin"].disable();
    }

    if(Item.Destination){
      this.NewInboundForm.controls["Destination"].enable();
    }else{
      this.NewInboundForm.controls["Destination"].disable();
    }

    if(Item.UnitOfMeasurement === "Pallet"){
      this.NewInboundForm.controls["BoxesQuantity"].disable();
      this.NewInboundForm.controls["PartsQuantity"].disable();
      this.NewInboundForm.patchValue({
        TotalQuantity:1
      })
    }else if(Item.UnitOfMeasurement === "Box"){
      this.NewInboundForm.controls["BoxesQuantity"].enable();
      this.NewInboundForm.controls["BoxesQuantity"].updateValueAndValidity();

      this.NewInboundForm.controls["PartsQuantity"].disable();
    }else if(Item.UnitOfMeasurement === "RAN"){
      this.NewInboundForm.controls["BoxesQuantity"].enable();
      this.NewInboundForm.patchValue({
        BoxesQuantity:1
      });
      this.NewInboundForm.controls["PartsQuantity"].disable();
    }else{
      if(Item.SNP.valueOf() > 1){
        this.NewInboundForm.controls["BoxesQuantity"].enable();
        this.NewInboundForm.controls["BoxesQuantity"].updateValueAndValidity();
      }

      this.NewInboundForm.controls["PartsQuantity"].enable();
      this.NewInboundForm.controls["PartsQuantity"].updateValueAndValidity();
    }

    if(this.Customer.Type === 'VMI'){
      this.NewInboundForm.controls["PartsQuantity"].enable();
      this.NewInboundForm.controls["PartsQuantity"].addValidators(Validators.required);
      this.NewInboundForm.controls["PartsQuantity"].updateValueAndValidity();
    }

    this.NewInboundForm.controls["TotalQuantity"].updateValueAndValidity();

    /*0*/this.Settings.push(this.NewInboundForm.controls["Invoice"].enabled ? true : false);
    /*1*/this.Settings.push(this.NewInboundForm.controls["Lot"].enabled ? true : false);
    /*2*/this.Settings.push(this.NewInboundForm.controls["PackingList"].enabled ? true : false);
    /*3*/this.Settings.push(this.NewInboundForm.controls["SerialNumber"].enabled ? true : false);
    /*4*/this.Settings.push(this.NewInboundForm.controls["Origin"].enabled ? true : false);
    /*5*/this.Settings.push(this.NewInboundForm.controls["Destination"].enabled ? true : false);
    /*6*/this.Settings.push(this.NewInboundForm.controls["ExpirationDate"].enabled ? true : false);
    /*7*/this.Settings.push(this.NewInboundForm.controls["ManufatureDate"].enabled ? true : false);
    /*8*/this.Settings.push(this.NewInboundForm.controls["InitWeight"].enabled ? true : false);
    /*9*/this.Settings.push(this.NewInboundForm.controls["PurchaseOrder"].enabled ? true : false);
   /*10*/this.Settings.push(this.NewInboundForm.controls["JOB"].enabled ? true : false);
   /*11*/this.Settings.push(this.NewInboundForm.controls["CDN"].enabled ? true : false);

    this.SettingsFlag=false;
  }

  ConvertWeights(){
    let Init, Final, Res:number =0;
    if(this.NewInboundForm.value.InitWeightUnit === "kg"){
      Init = 1;
    }else if(this.NewInboundForm.value.InitWeightUnit === "lb"){
      Init = 2;
    }else{
      Init = 3;
    }

    if(this.NewInboundForm.value.FinalWeightUnit === "kg"){
      Final = 1;
    }else if(this.NewInboundForm.value.FinalWeightUnit === "lb"){
      Final = 2;
    }else{
      Final = 3;
    }

    console.log("Init: ",Init,", Final: ",Final);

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

    let PFW = this.ConversionsService.MassUnitConverter(Res,Number(this.NewInboundForm.value.InitWeight));

    console.log("PFW: ",PFW);

    let FW = (Number(PFW.toFixed(2)) - ( this.NewInboundForm.controls["TareWeight"].disabled ? 0 : Number(this.NewInboundForm.value.TareWeight)))
    
    console.log("FW: ",FW);

    this.NewInboundForm.patchValue({
      FinalWeight: Number(FW.toFixed(2))
    });

  }

  VerifySerialNumbers(){
    let Result = false;
    if(this.NewInboundForm.controls["SerialNumber"].enabled && this.NewInbounds.length>0){
      Result = this.NewInbounds.some(element => element.SerialNumber === String(this.NewInboundForm.value.SerialNumber));
    }
    
    if(Result){
      Swal.fire("Error","El serial ingresado ya se enceuntra en los registros","error");
      this.NewInboundForm.patchValue({
        SerialNumber:""
      })
    }
  }

  AddContent(){
    let SNP = Number(this.NewInboundForm.value.SNP);
    let BoxQuantity = this.NewInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewInboundForm.value.BoxesQuantity);
    let PartsQuantity = this.NewInboundForm.controls["PartsQuantity"].disabled ? 0 : Number(this.NewInboundForm.value.PartsQuantity);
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

    if(this.Labels.length<1){
      Aux.InboundDate = String(this.NewInboundForm.value.InboundDate);
      Aux.PalletFolio = String(this.NewInboundForm.value.PalletFolio);
      Aux.Container = String(this.NewInboundForm.value.Container);
      Aux.PalletNumber = String(this.NewInboundForm.value.PalletNumber);
      Aux.Tare = Number(this.NewInboundForm.value.TareWeight);
      Aux.WeightUnit = String(this.NewInboundForm.value.FinalWeightUnit);
      Aux.IMMEX = Boolean(this.Item.IMMEX);
      Aux.Load = String(this.NewInboundForm.value.Load);
      Aux.Grade = String(this.NewInboundForm.value.Grade);
      Aux.SlitWidth = Number(this.Item.SlitWidth);
      Aux.SlitWidthUnit = String(this.Item.SlitWidthUnit);
      Aux.Total = (SNP*BoxQuantity)+PartsQuantity;
      (this.NewInboundForm.controls["Invoice"].disabled ? '' : Aux.Invoice.push(String(this.NewInboundForm.value.Invoice)));
      (this.NewInboundForm.controls["PartNumber"].disabled ? '' : Aux.PartNumber.push(String(this.NewInboundForm.value.PartNumber)));
      (this.NewInboundForm.controls["Equivalent"].disabled ? '' : Aux.Equivalent.push(String(this.NewInboundForm.value.Equivalent)));
      (this.NewInboundForm.controls["SerialNumber"].disabled ? '' : Aux.SerialNumber.push(String(this.NewInboundForm.value.SerialNumber)));
      (this.NewInboundForm.controls["InitWeight"].disabled ? '' : Aux.NetWeight = Number(this.NewInboundForm.value.FinalWeight));
      (this.NewInboundForm.controls["Origin"].disabled ? '' : Aux.Origin = String(this.NewInboundForm.value.Origin));
      (this.NewInboundForm.controls["Destination"].disabled ? '' : Aux.Destination = String(this.NewInboundForm.value.Destination));
      (this.NewInboundForm.controls["Lot"].disabled ? '' : Aux.Lot.push(String(this.NewInboundForm.value.Lot)));
      (this.NewInboundForm.controls["PackingList"].disabled ? '' : Aux.PackingList = String(this.NewInboundForm.value.PackingList));
      (this.NewInboundForm.controls["Description"].disabled ? '' : Aux.Description.push(String(this.NewInboundForm.value.Description)));
      (this.NewInboundForm.controls["ManufatureDate"].disabled ? '' : Aux.ManufactureDate.push(String(this.NewInboundForm.value.ManufatureDate)));
      (this.NewInboundForm.controls["ExpirationDate"].disabled ? '' : Aux.ExpirationDate.push(String(this.NewInboundForm.value.ExpirationDate)));
      (this.NewInboundForm.controls["PurchaseOrder"].disabled ? '' : Aux.PurchaseOrder.push(String(this.NewInboundForm.value.PurchaseOrder)));
    
      this.Labels.push(Aux);
    }else{
      let exist=false;
      for(let i=0;i<this.Labels.length;i++){
        if(this.Labels[i].PalletFolio === String(this.NewInboundForm.value.PalletFolio)){
          exist = true;
          Aux.Total += (SNP*BoxQuantity)+PartsQuantity;
          (this.NewInboundForm.controls["Invoice"].disabled ? '' : this.Labels[i].Invoice.push(String(this.NewInboundForm.value.Invoice)));
          (this.NewInboundForm.controls["PartNumber"].disabled ? '' : this.Labels[i].PartNumber.push(String(this.NewInboundForm.value.PartNumber)));
          (this.NewInboundForm.controls["Equivalent"].disabled ? '' : this.Labels[i].Equivalent.push(String(this.NewInboundForm.value.Equivalent)));
          (this.NewInboundForm.controls["SerialNumber"].disabled ? '' : this.Labels[i].SerialNumber.push(String(this.NewInboundForm.value.SerialNumber)));
          (this.NewInboundForm.controls["Lot"].disabled ? '' : this.Labels[i].Lot.push(String(this.NewInboundForm.value.Lot)));
          (this.NewInboundForm.controls["Description"].disabled ? '' : this.Labels[i].Description.push(String(this.NewInboundForm.value.Description)));
          (this.NewInboundForm.controls["ManufatureDate"].disabled ? '' : this.Labels[i].ManufactureDate.push(String(this.NewInboundForm.value.ManufatureDate)));
          (this.NewInboundForm.controls["ExpirationDate"].disabled ? '' : this.Labels[i].ExpirationDate.push(String(this.NewInboundForm.value.ExpirationDate)));
          (this.NewInboundForm.controls["PurchaseOrder"].disabled ? '' : this.Labels[i].PurchaseOrder.push(String(this.NewInboundForm.value.PurchaseOrder)));
          break;
        }
      }

      if(!exist){
        Aux.InboundDate = String(this.NewInboundForm.value.InboundDate);
        Aux.PalletFolio = String(this.NewInboundForm.value.PalletFolio);
        Aux.Container = String(this.NewInboundForm.value.Container);
        Aux.PalletNumber = String(this.NewInboundForm.value.PalletNumber);
        Aux.Tare = Number(this.NewInboundForm.value.TareWeight);
        Aux.WeightUnit = String(this.NewInboundForm.value.FinalWeightUnit);
        Aux.IMMEX = Boolean(this.Item.IMMEX);
        Aux.Load = String(this.NewInboundForm.value.Load);
        Aux.Grade = String(this.NewInboundForm.value.Grade);
        Aux.SlitWidth = Number(this.Item.SlitWidth);
        Aux.SlitWidthUnit = String(this.Item.SlitWidthUnit);
        Aux.Total = (SNP*BoxQuantity)+PartsQuantity;
        (this.NewInboundForm.controls["Invoice"].disabled ? '' : Aux.Invoice.push(String(this.NewInboundForm.value.Invoice)));
        (this.NewInboundForm.controls["PartNumber"].disabled ? '' : Aux.PartNumber.push(String(this.NewInboundForm.value.PartNumber)));
        (this.NewInboundForm.controls["Equivalent"].disabled ? '' : Aux.Equivalent.push(String(this.NewInboundForm.value.Equivalent)));
        (this.NewInboundForm.controls["SerialNumber"].disabled ? '' : Aux.SerialNumber.push(String(this.NewInboundForm.value.SerialNumber)));
        (this.NewInboundForm.controls["InitWeight"].disabled ? '' : Aux.NetWeight = Number(this.NewInboundForm.value.FinalWeight));
        (this.NewInboundForm.controls["Origin"].disabled ? '' : Aux.Origin = String(this.NewInboundForm.value.Origin));
        (this.NewInboundForm.controls["Destination"].disabled ? '' : Aux.Destination = String(this.NewInboundForm.value.Destination));
        (this.NewInboundForm.controls["Lot"].disabled ? '' : Aux.Lot.push(String(this.NewInboundForm.value.Lot)));
        (this.NewInboundForm.controls["PackingList"].disabled ? '' : Aux.PackingList = String(this.NewInboundForm.value.PackingList));
        (this.NewInboundForm.controls["Description"].disabled ? '' : Aux.Description.push(String(this.NewInboundForm.value.Description)));
        (this.NewInboundForm.controls["ManufatureDate"].disabled ? '' : Aux.ManufactureDate.push(String(this.NewInboundForm.value.ManufatureDate)));
        (this.NewInboundForm.controls["ExpirationDate"].disabled ? '' : Aux.ExpirationDate.push(String(this.NewInboundForm.value.ExpirationDate)));
        (this.NewInboundForm.controls["PurchaseOrder"].disabled ? '' : Aux.PurchaseOrder.push(String(this.NewInboundForm.value.PurchaseOrder)));
        
        this.Labels.push(Aux);
      }
    }


    
    this.NewInbounds.unshift({
      _id:"",
      InboundDate: String(this.NewInboundForm.value.InboundDate),
      InboundFolio: String(this.NewInboundForm.value.InboundFolio),
      ASNFolio:"N/A",
      ShipmentPlanFolio:"N/A",
      PalletFolio: String(this.NewInboundForm.value.PalletFolio),
      Container: String(this.NewInboundForm.value.Container),
      ItemCode: Number(this.NewInboundForm.value.Code),
      PalletNumber: this.PaletFolioNumber,
      UserPalletNumber: String(this.NewInboundForm.value.PalletNumber),
      SKU: (this.NewInboundForm.controls["SKU"].disabled ? 0 : Number(this.NewInboundForm.value.SKU)),
      EAN: (this.NewInboundForm.controls["EAN"].disabled ? "N/A" : String(this.NewInboundForm.value.EAN)),
      RAN: (this.NewInboundForm.controls["RAN"].disabled ? "N/A" : String(this.NewInboundForm.value.RAN)),
      PartNumber: (this.NewInboundForm.controls["PartNumber"].disabled ? "N/A" : String(this.NewInboundForm.value.PartNumber)),
      Equivalent: (this.NewInboundForm.controls["Equivalent"].disabled ? "N/A" : (String(this.NewInboundForm.value.Equivalent) === "null" || String(this.NewInboundForm.value.Equivalent) === "" ? "N/A" : String(this.NewInboundForm.value.Equivalent))),
      UnitOfMeasurement: this.Item.UnitOfMeasurement,
      Description: (this.NewInboundForm.controls["Description"].disabled ? "N/A" : String(this.NewInboundForm.value.Description)),
      SNP: Number(this.NewInboundForm.value.SNP),
      Invoice: (this.NewInboundForm.controls["Invoice"].disabled ? "N/A" : String(this.NewInboundForm.value.Invoice)),
      Lot: (this.NewInboundForm.controls["Lot"].disabled ? "N/A" : String(this.NewInboundForm.value.Lot)),
      PackingList: (this.NewInboundForm.controls["PackingList"].disabled ? "N/A" : String(this.NewInboundForm.value.PackingList)),
      SerialNumber: (this.NewInboundForm.controls["SerialNumber"].disabled ? "N/A" : String(this.NewInboundForm.value.SerialNumber)),
      Origin: (this.NewInboundForm.controls["Origin"].disabled ? "N/A" : String(this.NewInboundForm.value.Origin)),
      Destination: (this.NewInboundForm.controls["Destination"].disabled ? "N/A" : String(this.NewInboundForm.value.Destination)),
      InitWeight: (this.NewInboundForm.controls["InitWeight"].disabled ? 0 : Number(this.NewInboundForm.value.InitWeight)),
      InitWeightUnit: (this.NewInboundForm.controls["InitWeightUnit"].disabled ? "N/A" : String(this.NewInboundForm.value.InitWeightUnit)),
      FinalWeight: (this.NewInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewInboundForm.value.FinalWeight)),
      FinalWeightUnit: (this.NewInboundForm.controls["FinalWeightUnit"].disabled ? "N/A" : String(this.NewInboundForm.value.FinalWeightUnit)),
      TareWeight: (this.NewInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewInboundForm.value.TareWeight)),
      ExpirationDate: (this.NewInboundForm.controls["ExpirationDate"].disabled ? "N/A" : String(this.NewInboundForm.value.ExpirationDate)),
      ManufatureDate: (this.NewInboundForm.controls["ManufatureDate"].disabled ? "N/A" : String(this.NewInboundForm.value.ManufatureDate)),
      ExpirationDateAlert: (this.NewInboundForm.controls["ExpirationDate"].disabled ? 0 : this.Item.ExpirationDateAlert),
      ItemBlockingByExpiration: (this.NewInboundForm.controls["ExpirationDate"].disabled ? 0 : this.Item.ItemBlockingByExpiration),
      PurchaseOrder: (this.NewInboundForm.controls["PurchaseOrder"].disabled ? "N/A" : String(this.NewInboundForm.value.PurchaseOrder)),
      BoxesQuantity: (this.NewInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewInboundForm.value.BoxesQuantity)),
      PartsQuantity: (this.NewInboundForm.controls["PartsQuantity"].disabled ? 0 : Number(this.NewInboundForm.value.PartsQuantity)),
      TotalQuantity: (this.Item.UnitOfMeasurement === "RAN" || this.Item.UnitOfMeasurement === "Pallet") ? 1 : (SNP*BoxQuantity)+PartsQuantity,
      InboundComment: (this.NewInboundForm.controls["InboundComment"].disabled ? "N/A" : String(this.NewInboundForm.value.InboundComment)),
      ItemComment: (this.NewInboundForm.controls["ItemComment"].disabled ? "N/A" : String(this.NewInboundForm.value.ItemComment)),
      Warehouse:this.WarehouseName,
      Customer: this.Customer.ShortName,
      UserEmployee_ID: this.User.Employee_ID,
      RegistrationDateAndTime: moment().subtract({hours:6}).format ("YYYY-MM-DDTHH:mm:ss.SSS"),
      IMMEX:this.Item.IMMEX,
      IMMEXValidity: (this.NewInboundForm.controls["IMMEXValidity"].disabled ? "N/A" : String(this.NewInboundForm.value.IMMEXValidity)),
      JOB:(this.NewInboundForm.controls["JOB"].disabled ? 'N/A' : String(this.NewInboundForm.value.JOB)),
      CDN: (this.NewInboundForm.controls["CDN"].disabled ?'N/A': String(this.NewInboundForm.value.CDN)),
      Status: "New",
      Grade:(this.NewInboundForm.controls["Grade"].disabled ? "N/A" : String(this.NewInboundForm.value.Grade) === "" ? "N/A" : String(this.NewInboundForm.value.Grade)),
      Load:(this.NewInboundForm.controls["Load"].disabled ? "N/A" : String(this.NewInboundForm.value.Load) === "" ? "N/A" : String(this.NewInboundForm.value.Load)),
      SlitWidth: (this.NewInboundForm.controls["SlitWidth"].disabled ? 0 : Number(this.NewInboundForm.value.SlitWidth)),
      SlitWidthUnit: (this.NewInboundForm.controls["SlitWidthUnit"].disabled ? "N/A" : String(this.NewInboundForm.value.SlitWidthUnit) === "" ? "N/A" : String(this.NewInboundForm.value.SlitWidthUnit)),
      Type:1
    });

    this.InboundsToSave.unshift(this.NewInbounds[0]);

    console.log("Inbounds: ",this.InboundsToSave);
    
    this.InventoryFilter.unshift({
      InboundDate: String(this.NewInboundForm.value.InboundDate),
      ItemCode:Number(this.NewInboundForm.value.Code),
      SKU: (this.NewInboundForm.controls["SKU"].disabled ? 0 : Number(this.NewInboundForm.value.SKU)),
      EAN: (this.NewInboundForm.controls["EAN"].disabled ? "N/A" : String(this.NewInboundForm.value.EAN)),
      RAN: (this.NewInboundForm.controls["RAN"].disabled ? "N/A" : String(this.NewInboundForm.value.RAN)),
      PartNumber: (this.NewInboundForm.controls["PartNumber"].disabled ? "N/A" : String(this.NewInboundForm.value.PartNumber)),
      Equivalent: (this.NewInboundForm.controls["PartNumber"].disabled ? "N/A" : (this.Item.Equivalent === "null" ? "N/A" : this.Item.Equivalent)),
      Description: (this.NewInboundForm.controls["Description"].disabled ? "N/A" : String(this.NewInboundForm.value.Description)),
      SNP: Number(this.NewInboundForm.value.SNP),
      Invoice: (this.NewInboundForm.controls["Invoice"].disabled ? "N/A" : String(this.NewInboundForm.value.Invoice)),
      Lot: (this.NewInboundForm.controls["Lot"].disabled ? "N/A" : String(this.NewInboundForm.value.Lot)),
      PackingList: (this.NewInboundForm.controls["PackingList"].disabled ? "N/A" : String(this.NewInboundForm.value.PackingList)),
      SerialNumber: (this.NewInboundForm.controls["SerialNumber"].disabled ? "N/A" : String(this.NewInboundForm.value.SerialNumber)),
      Origin: (this.NewInboundForm.controls["Origin"].disabled ? "N/A" : String(this.NewInboundForm.value.Origin)),
      Destination: (this.NewInboundForm.controls["Destination"].disabled ? "N/A" : String(this.NewInboundForm.value.Destination)),
      InitWeight: (this.NewInboundForm.controls["InitWeight"].disabled ? 0 : Number(this.NewInboundForm.value.InitWeight)),
      InitWeightUnit: (this.NewInboundForm.controls["InitWeightUnit"].disabled ? "N/A" : String(this.NewInboundForm.value.InitWeightUnit)),
      FinalWeight: (this.NewInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewInboundForm.value.FinalWeight)),
      FinalWeightUnit: (this.NewInboundForm.controls["FinalWeightUnit"].disabled ? "N/A" : String(this.NewInboundForm.value.FinalWeightUnit)),
      ExpirationDate: (this.NewInboundForm.controls["ExpirationDate"].disabled ? null : String(this.NewInboundForm.value.ExpirationDate)),
      ManufatureDate: (this.NewInboundForm.controls["ManufatureDate"].disabled ? null : String(this.NewInboundForm.value.ManufatureDate)),
      PurchaseOrder: (this.NewInboundForm.controls["PurchaseOrder"].disabled ? "N/A" : String(this.NewInboundForm.value.PurchaseOrder)),
      Warehouse:this.WarehouseName,
      Customer: this.Customer.ShortName,
      PalletFolio: String(this.NewInboundForm.value.PalletFolio),
      Location:"Receipt",
      IMMEX: this.Item.IMMEX,
      JOB: (this.NewInboundForm.controls["JOB"].disabled ? "N/A" : String(this.NewInboundForm.value.JOB)),
      CDN: (this.NewInboundForm.controls["CDN"].disabled ? "N/A" : String(this.NewInboundForm.value.CDN)),
      Grade: (this.NewInboundForm.controls["Grade"].disabled ? "N/A" : String(this.NewInboundForm.value.Grade)),
      Load: (this.NewInboundForm.controls["Load"].disabled ? "N/A" : String(this.NewInboundForm.value.Load))
    });

    let AuxInboundFolio = sessionStorage.getItem('InboundFolio');
    let InboundFolio = AuxInboundFolio ? AuxInboundFolio : "";

    if(this.Item.UnitOfMeasurement === "Pallet" || this.Item.UnitOfMeasurement === "RAN"){
      this.AddNewPallet();
    }

    this.QuantityOfRegisters++;

    this.Item = {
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

    this.ResetToInitialState();
    this.Settings=[];
    this.SettingsFlag=true;
    let AuxFormDate = String(this.NewInboundForm.value.InboundDate);
    let AuxInvoice = (this.NewInboundForm.controls["Invoice"].enabled ? this.NewInboundForm.value.Invoice : "");
    let AuxLot = (this.NewInboundForm.controls["Lot"].enabled ? this.NewInboundForm.value.Lot : "");
    let AuxPackingList = (this.NewInboundForm.controls["PackingList"].enabled ? this.NewInboundForm.value.PackingList : "")
    let AuxPO = (this.NewInboundForm.controls["PurchaseOrder"].enabled ? this.NewInboundForm.value.PurchaseOrder : "");
    let AuxCDN = (this.NewInboundForm.controls["CDN"].enabled ? this.NewInboundForm.value.CDN : "");
    let InboundComment = String(this.NewInboundForm.value.InboundComment);

    this.NewInboundForm.patchValue({
      InboundDate: AuxFormDate,
      InboundFolio: InboundFolio,
      Container: String(this.NewInbounds[0].Container),
      SKU: 0,
      EAN: '',
      RAN: '',
      PartNumber: '',
      Description: '',
      PalletFolio: InboundFolio +'-'+ this.PaletFolioNumber,
      PalletNumber: String(this.PaletNumber),
      SNP: 0,
      Invoice: AuxInvoice,
      Lot: AuxLot,
      PackingList: AuxPackingList,
      SerialNumber: '',
      Origin: '',
      Destination: '',
      InitWeightUnit: 'kg',
      InitWeight: 0,
      FinalWeightUnit: 'kg',
      FinalWeight: 0,
      ExpirationDate: '',
      ManufatureDate: '',
      PurchaseOrder: AuxPO,
      QuantityUnit: '',
      PartsQuantity: 0,
      BoxesQuantity: 0,
      TotalQuantity:0,
      InboundComment: InboundComment,
      Code: 0,
      Status: '',
      JOB:"",
      CDN:AuxCDN
    });


    if(this.QuantityOfRegisters === 10){
      this.OnSubmit();
    }
  }

  AddNewPallet(){
    let AuxInboundFolio = sessionStorage.getItem("InboundFolio");
    let InboundFolio = AuxInboundFolio ? AuxInboundFolio : "";

    let Valid = this.NewInbounds.find(element => element.PalletNumber === this.PaletNumber);

    if(Valid === undefined){
      Swal.fire("Advertencia","Se esta saltando un número consecutivo de pallet","warning");
      return;
    }

    this.PaletFolioNumber++;
    this.PaletNumber++;

    this.NewInboundForm.patchValue({
      PalletFolio: InboundFolio + '-' +this.PaletFolioNumber,
      PalletNumber: String(this.PaletNumber)
    });

    console.log(this.Labels);
  }

  ResetToInitialState(){
    this.NewInboundForm.controls["Container"].enable();
    this.NewInboundForm.controls["Container"].addValidators(Validators.required);
    this.NewInboundForm.controls["Container"].updateValueAndValidity();

    this.NewInboundForm.controls["Status"].enable();
    this.NewInboundForm.controls["Status"].addValidators(Validators.required);
    this.NewInboundForm.controls["Status"].updateValueAndValidity();

    this.NewInboundForm.controls["Code"].enable();
    this.NewInboundForm.controls["SKU"].enable();
    this.NewInboundForm.controls["EAN"].enable();
    this.NewInboundForm.controls["RAN"].enable();
    this.NewInboundForm.controls["PartNumber"].enable();
    this.NewInboundForm.controls["PalletFolio"].enable();
    this.NewInboundForm.controls["SNP"].enable();
    this.NewInboundForm.controls["QuantityUnit"].enable();

    this.NewInboundForm.controls["Description"].disable();
    // this.NewInboundForm.controls["Invoice"].disable();
    // this.NewInboundForm.controls["Lot"].disable();
    // this.NewInboundForm.controls["PackingList"].disable();
    this.NewInboundForm.controls["SerialNumber"].disable();
    this.NewInboundForm.controls["Origin"].disable();
    this.NewInboundForm.controls["Destination"].disable();
    this.NewInboundForm.controls["InitWeightUnit"].disable();
    this.NewInboundForm.controls["InitWeight"].disable();
    this.NewInboundForm.controls["FinalWeightUnit"].disable();
    this.NewInboundForm.controls["FinalWeight"].disable();
    this.NewInboundForm.controls["ExpirationDate"].disable();
    this.NewInboundForm.controls["ManufatureDate"].disable();
    // this.NewInboundForm.controls["PurchaseOrder"].disable();
    this.NewInboundForm.controls["PartsQuantity"].disable();
    this.NewInboundForm.controls["BoxesQuantity"].disable();
    this.NewInboundForm.controls["JOB"].disable();
    // this.NewInboundForm.controls["CDN"].disable();

    this.NewInboundForm.controls["Code"].reset();
    this.NewInboundForm.controls["SKU"].reset();
    this.NewInboundForm.controls["EAN"].reset();
    this.NewInboundForm.controls["RAN"].reset();

    this.NewInboundForm.controls["Description"].reset();
    this.NewInboundForm.controls["SNP"].reset();
    this.NewInboundForm.controls["SNP"].updateValueAndValidity();
    // this.NewInboundForm.controls["Invoice"].reset();
    // this.NewInboundForm.controls["Lot"].reset();
    // this.NewInboundForm.controls["PackingList"].reset();
    this.NewInboundForm.controls["SerialNumber"].reset();
    this.NewInboundForm.controls["Origin"].reset();
    this.NewInboundForm.controls["Destination"].reset();
    this.NewInboundForm.controls["InitWeightUnit"].reset();
    this.NewInboundForm.controls["InitWeight"].reset();
    this.NewInboundForm.controls["FinalWeightUnit"].reset();
    this.NewInboundForm.controls["FinalWeight"].reset();
    this.NewInboundForm.controls["ExpirationDate"].reset();
    this.NewInboundForm.controls["ManufatureDate"].reset();
    // this.NewInboundForm.controls["PurchaseOrder"].reset();
    this.NewInboundForm.controls["PartsQuantity"].reset();
    this.NewInboundForm.controls["BoxesQuantity"].reset();
    this.NewInboundForm.controls["JOB"].reset();
    // this.NewInboundForm.controls["CDN"].reset();
  }

  SelecteInboundForDetails(ItemSelected:Inbound){
    this.OneInbound = ItemSelected;
  }

  FormatStringDate(Date:string){
    return (Date === "N/A" ? Date : moment(Date).format("DD/MM/YYYY"));
  }

  EndInbound(){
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

    this.PDFMakeServices.SetLabelInfoArray(this.Labels);
    
    this.PDFMakeServices.setSizeAndMarginsAndOrientationArray('LETTER',[20,20],'landscape',this.Customer.ShortName,this.Customer.LabelType.valueOf() === 7 ? 15 : this.Customer.LabelType.valueOf(),false);
    this.PDFMakeServices.clearLabel();
  }

  EndInboundButton(){
    Swal.fire({
      title:"Advertencia",
      text:"¿Desea terminar el recibo?",
      icon:"question",
      allowEscapeKey:false,
      allowOutsideClick:false,
      showCancelButton:true,
      cancelButtonText:"No",
      cancelButtonColor:"#DC3545",
      confirmButtonText:"Si",
      confirmButtonColor:"#188754"
    }).then((result)=>{
      if(result.isConfirmed){
        this.EndInbBtn = true;
        this.OnSubmit();
      }
    });
  }

  OnSubmit(){
    this.InventoryFilter.pop();
    this.InboundsService.CreateNewInbounds(this.InboundsToSave,this.InventoryFilter,this.Customer.Type,this.Token).subscribe({
      next:(resp)=>{
        this.InboundsToSave=[];
        this.InventoryFilter=[{}];
        if(this.EndInbBtn){
          Swal.fire("Notificación","Se guardo la entrada de manera satisfactoria","success");
          CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inbound Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.WarehouseName]],this.NewInbounds, this.NewInbounds[0].InboundFolio.valueOf());
          this.EndInbound();
          this.router.navigate(['Inbound/InboundList']);
        }else{
          Swal.fire("Notificación","Se guardo la PARCIALMENTE la entrada de manera satisfactoria","success");
          for(let i=0;i<10;i++){
            this.NewInbounds[i].Status = "DB";
          }
          this.QuantityOfRegisters = 0;
        }
      },error:(err)=>{
        if(err.status===422){
          Swal.fire("Error","Ocurrio un error al guardar en la base de datos","error");
        }else{
          Swal.fire('Error',"Algo impide que se almacene la entrada","error");
        }
        CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inbound Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.WarehouseName]],this.NewInbounds, this.NewInbounds[0].InboundFolio.valueOf());
      }
    })
  }

  UpdateSettings(){
    ((typeof this.Settings[0])?String(this.Settings[0]) === "true" : this.Settings[0])  ? this.NewInboundForm.controls["Invoice"].enable() : this.NewInboundForm.controls["Invoice"].disable();
    ((typeof this.Settings[1])?String(this.Settings[1]) === "true" : this.Settings[1])  ? this.NewInboundForm.controls["Lot"].enable() : this.NewInboundForm.controls["Lot"].disable();
    ((typeof this.Settings[2])?String(this.Settings[2]) === "true" : this.Settings[2])  ? this.NewInboundForm.controls["PackingList"].enable() : this.NewInboundForm.controls["PackingList"].disable();
    ((typeof this.Settings[3])?String(this.Settings[3]) === "true" : this.Settings[3])  ? this.NewInboundForm.controls["SerialNumber"].enable() : this.NewInboundForm.controls["SerialNumber"].disable();
    ((typeof this.Settings[4])?String(this.Settings[4]) === "true" : this.Settings[4])  ? this.NewInboundForm.controls["Origin"].enable() : this.NewInboundForm.controls["Origin"].disable();
    ((typeof this.Settings[5])?String(this.Settings[5]) === "true" : this.Settings[5])  ? this.NewInboundForm.controls["Destination"].enable() : this.NewInboundForm.controls["Destination"].disable();
    ((typeof this.Settings[6])?String(this.Settings[6]) === "true" : this.Settings[6])  ? this.NewInboundForm.controls["ExpirationDate"].enable() : this.NewInboundForm.controls["ExpirationDate"].disable();
    ((typeof this.Settings[7])?String(this.Settings[7]) === "true" : this.Settings[7])  ? this.NewInboundForm.controls["ManufatureDate"].enable() : this.NewInboundForm.controls["ManufatureDate"].disable();
    if(((typeof this.Settings[8])?String(this.Settings[8]) === "true" : this.Settings[8])){
      this.NewInboundForm.controls["InitWeight"].enable()
      this.NewInboundForm.controls["InitWeightUnit"].enable()
      this.NewInboundForm.controls["FinalWeight"].enable()
      this.NewInboundForm.controls["FinalWeightUnit"].enable()
    }else{
      this.NewInboundForm.controls["InitWeight"].disable()
      this.NewInboundForm.controls["InitWeightUnit"].disable()
      this.NewInboundForm.controls["FinalWeight"].disable()
      this.NewInboundForm.controls["FinalWeightUnit"].disable()
    }
    ((typeof this.Settings[9])?String(this.Settings[9]) === "true" : this.Settings[9]) ? this.NewInboundForm.controls["PurchaseOrder"].enable() : this.NewInboundForm.controls["PurchaseOrder"].disable();
    ((typeof this.Settings[10])?String(this.Settings[10]) === "true" : this.Settings[10]) ? this.NewInboundForm.controls["JOB"].enable() : this.NewInboundForm.controls["JOB"].disable();
    ((typeof this.Settings[11])?String(this.Settings[11]) === "true" : this.Settings[11]) ? this.NewInboundForm.controls["CDN"].enable() : this.NewInboundForm.controls["CDN"].disable();
  }

  UpdateCatalog(){
    this.CatalogsService.GetUniqueCode(this.Token).subscribe({
      next:(resp)=>{
        this.SelectedItem.SKU = (this.Customer.ShortName === "RABBIT" ? -1 : 0);
        this.SelectedItem.EAN = (this.NewItemForm.controls["EAN"].disabled ? "" : String(this.NewItemForm.value.EAN));
        this.SelectedItem.Description = (this.NewItemForm.controls["Description"].disabled ? "" : String(this.NewItemForm.value.Description));
        this.SelectedItem.PartNumber = (this.NewItemForm.controls["PartNumber"].disabled ? "" : String(this.NewItemForm.value.PartNumber));
        this.SelectedItem.SNP = Number(this.NewItemForm.value.SNP);
        this.SelectedItem.ExpirationDate = (String(this.NewItemForm.value.ExpirationDate) === 'true' ? true : false );
        this.SelectedItem.ExpirationDateAlert = (this.SelectedItem.ExpirationDate ? 7 : 0);
        this.SelectedItem.ItemBlockingByExpiration = (this.SelectedItem.ExpirationDate ? 7 : 0);
        this.SelectedItem.ManufactureDate = (String(this.NewItemForm.value.ManufactureDate) === 'true' ? true : false );
        this.SelectedItem.Weight = (String(this.NewItemForm.value.Weight) === "true" ? true : false);
        this.SelectedItem.WeightUnit = (this.SelectedItem.Weight ? String(this.NewItemForm.value.WeightUnit) : "N/A");
        this.SelectedItem.TareWeight =  (this.SelectedItem.Weight ? Number(this.NewItemForm.value.TareWeight) : 0);
        this.SelectedItem.IMMEX = (String(this.NewItemForm.value.IMMEX) === "true" ? true : false);
        this.SelectedItem.Lot = (String(this.NewItemForm.value.Lot) === "true" ? true : false);
        this.SelectedItem.Invoice = (String(this.NewItemForm.value.Invoice) === "true" ? true : false);
        this.SelectedItem.PurchaseOrder = (String(this.NewItemForm.value.PurchaseOrder) === "true" ? true : false);
        this.SelectedItem.SerialNumber = (String(this.NewItemForm.value.SerialNumber) === "true" ? true : false);
        this.SelectedItem.Origin = (String(this.NewItemForm.value.Origin) === "true" ? true : false);
        this.SelectedItem.Destination = (String(this.NewItemForm.value.Destination) === "true" ? true : false);
        this.SelectedItem.RAN = (String(this.NewItemForm.value.RAN) === "true" ? true : false);
        this.SelectedItem.Repack = false;
        this.SelectedItem.JOB = (String(this.NewItemForm.value.JOB) === "true" ? true : false);
        this.SelectedItem.CDN = (String(this.NewItemForm.value.CDN) === "true" ? true : false);
        this.SelectedItem.Status = (this.Customer.ShortName === "RABBIT" ? "New Item" : "ACTIVE");
        this.SelectedItem.Customer = this.Customer.ShortName;
        this.SelectedItem.Code = resp.data;
        this.SelectedItem.Category = String(this.NewItemForm.value.Category);
        this.SelectedItem.Classification = (this.NewItemForm.controls["Classification"].disabled ? "N/A" : String(this.NewItemForm.value.Classification));
        this.SelectedItem.SlitWidth = (this.NewItemForm.controls["SlitWidth"].disabled ? 0 : Number(this.NewItemForm.value.SlitWidth));
        this.SelectedItem.SlitWidthUnit = (this.SelectedItem.SlitWidth ? String(this.NewItemForm.value.SlitWidthUnit) : "N/A");
        this.SelectedItem.UnitOfMeasurement = String(this.NewItemForm.value.UnitOfMeasurement);
        this.SelectedItem.Type = 1;

        console.log("Selected Item: ",this.SelectedItem);

        this.NewCatalogItems.push(this.SelectedItem);

        this.CatalogsService.CreateOneNewItem(this.SelectedItem,this.WarehouseName,this.Token).subscribe({
          next:(resp)=>{
            Swal.fire("Notificación","Item creado de manera exitosa","success");
            Swal.fire({
              title:"Notificación",
              text:"Item creado de manera exitosa",
              icon:"success",
              allowEscapeKey:false,
              allowOutsideClick:false,
              timer: 15000,
              timerProgressBar:true,
              showConfirmButton:false
            }).then((result)=>{
              if(result.dismiss === Swal.DismissReason.timer){
                this.NewItemBand=false;
                if(this.NewInboundForm.value.EAN === ""){
                  this.GetItemFromCatalogByPartNumber();
                }else{
                  this.GetItemFromCatalogByEAN();
                }
              }
            });
          },error:(err)=>{
            Swal.fire("Error","Ocurrio un error que impide la creación del item","error");
          }
        });
        // console.log(this.NewCatalogItems);
      }
    });
    this.SelectedItem={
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

    // this.NewInboundForm.reset();
  }

  CancelCatalogUpdate(){
    let AuxInboundFolio = sessionStorage.getItem('InboundFolio');
    let InboundFolio = AuxInboundFolio ? AuxInboundFolio : "";
    Swal.fire({
      title:"Advertencia",
      text:"¿Desea no registrar el nuevo item?",
      icon:"question",
      showDenyButton:true,
      denyButtonText:"No, no registrar",
      confirmButtonText:"Si, si registrar"  
    }).then((result)=>{
      if(result.isDenied){
        this.NewItemBand = false;
        this.Item = {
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
      
        this.ResetToInitialState();
        this.Settings=[];
        this.SettingsFlag=true;
        this.NewInboundForm.patchValue({
          InboundDate: moment().format('YYYY-MM-DD'),
          InboundFolio: InboundFolio,
          Container: String(this.NewInbounds[0].Container),
          SKU: 0,
          EAN: '',
          RAN: '',
          PartNumber: '',
          Description: '',
          PalletFolio: InboundFolio +'-'+ this.PaletFolioNumber,
          PalletNumber: String(this.PaletNumber),
          SNP: 0,
          Invoice: '',
          Lot: '',
          PackingList: '',
          SerialNumber: '',
          Origin: '',
          Destination: '',
          InitWeightUnit: 'Kg',
          InitWeight: 0,
          FinalWeightUnit: 'Kg',
          FinalWeight: 0,
          ExpirationDate: '',
          ManufatureDate: '',
          PurchaseOrder: '',
          QuantityUnit: '',
          PartsQuantity: 0,
          BoxesQuantity: 0,
          InboundComment: '',
          Code: 0,
          Status: ''
        });
        this.SelectedItem={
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
      
        this.NewItemForm.reset();
      }
    });

    
  }

  ChangeItemsPerPage(){
    this.itemsPerPage = Number(this.NewInboundForm.value.itemsPerPage);
  }

  ValidateContainerIsNotEmpty(){
    if(String(this.NewInboundForm.value.Container) !== "" && this.NewInboundForm.value.Container !== null && this.NewInboundForm.value.Container !== undefined){
      this.NewInboundForm.controls["SKU"].enable();
      this.NewInboundForm.controls["EAN"].enable();
      this.NewInboundForm.controls["RAN"].enable();
      this.NewInboundForm.controls["PartNumber"].enable();
      this.NewInboundForm.controls["PalletNumber"].enable();
      this.NewInboundForm.controls["Status"].enable();
      this.NewInboundForm.controls["InboundComment"].enable();

      this.NewInboundForm.controls["SKU"].updateValueAndValidity();
      this.NewInboundForm.controls["EAN"].updateValueAndValidity();
      this.NewInboundForm.controls["RAN"].updateValueAndValidity();
      this.NewInboundForm.controls["PartNumber"].updateValueAndValidity();
      this.NewInboundForm.controls["PalletNumber"].updateValueAndValidity();
      this.NewInboundForm.controls["Status"].updateValueAndValidity();
      this.NewInboundForm.controls["InboundComment"].updateValueAndValidity();
    }
  }

  RowBackgroundColor(Status:String){
    let Color;

    switch(Status){
      case "New":
        Color = '#E0C760';
        break;
      case "DB":
        Color = '#70B26F'
        break;
      case "Shortage":
        Color = '#D06A5B'
        break;
      case "Overage":
        Color = '#D9985B'
        break;
    }
    // console.log(Color);
    return Color;
  }
  
  SelectTare(){
    this.TareSelecte ? this.TareSelecte=false : this.TareSelecte = true;
    this.AddValidatorToTareWeight()
  }

  SelectSKU(){
    this.SKUSelecte ? this.SKUSelecte = false : this.SKUSelecte = true;
    this.AddValidatorToSKU();
  }

  SelectEAN(){
    this.EANSelecte ? this.EANSelecte = false : this.EANSelecte = true;
    this.AddValidatorToEAN();
  }

  SelectDescription(){
    this.DescriptionSelecte ? this.DescriptionSelecte = false : this.DescriptionSelecte = true;
    this.AddValidatorToDescription();
  }

  SelectPartNumber(){
    this.PartNumberSelecte ? this.PartNumberSelecte = false : this.PartNumberSelecte = true;
    this.AddValidatorToPartNumber();
  }

  SelectEquivalent(){
    this.EquivalentSelecte ? this.EquivalentSelecte = false : this.EquivalentSelecte = true;
    this.AddValidatorToEquivalent();
  }
  
  AddValidatorToTareWeight(){
    console.log(this.TareSelecte);
    if(this.TareSelecte){
      this.NewItemForm.controls['TareWeight'].enable()
      this.NewItemForm.controls['TareWeight'].addValidators([Validators.required,Validators.min(1)]);
    }else{
      this.NewItemForm.controls['TareWeight'].disable();
      this.NewItemForm.controls['TareWeight'].clearValidators();
    }

    this.NewItemForm.controls['TareWeight'].updateValueAndValidity();
  }

  AddValidatorToSKU(){
    if(this.SKUSelecte){
      this.NewItemForm.controls['SKU'].enable();
      this.NewItemForm.controls['SKU'].addValidators(Validators.required);
    }else{
      this.NewItemForm.controls['SKU'].disable();
      this.NewItemForm.controls['SKU'].clearValidators();
    }

    this.NewItemForm.controls['SKU'].updateValueAndValidity();
  }

  AddValidatorToEAN(){
    if(this.EANSelecte){
      this.NewItemForm.controls['EAN'].enable();
      this.NewItemForm.controls['EAN'].addValidators(Validators.required);
    }else{
      this.NewItemForm.controls['EAN'].disable();
      this.NewItemForm.controls['EAN'].clearValidators();
    }

    this.NewItemForm.controls['EAN'].updateValueAndValidity();
  }

  AddValidatorToDescription(){
    if(this.DescriptionSelecte){
      this.NewItemForm.controls['Description'].enable();
      this.NewItemForm.controls['Description'].addValidators(Validators.required);
    }else{
      this.NewItemForm.controls['Description'].disable();
      this.NewItemForm.controls['Description'].clearValidators();
    }

    this.NewItemForm.controls['Description'].updateValueAndValidity();
  }

  AddValidatorToPartNumber(){
    if(this.PartNumberSelecte){
      this.NewItemForm.controls['PartNumber'].enable();
      this.NewItemForm.controls['PartNumber'].addValidators(Validators.required);
    }else{
      this.NewItemForm.controls['PartNumber'].disable();
      this.NewItemForm.controls['PartNumber'].clearValidators();
    }

    this.NewItemForm.controls['PartNumber'].updateValueAndValidity();
  }

  AddValidatorToEquivalent(){
    if(this.EquivalentSelecte){
      this.NewItemForm.controls['Equivalent'].enable();
      this.NewItemForm.controls['Equivalent'].addValidators(Validators.required);
    }else{
      this.NewItemForm.controls['Equivalent'].disable();
      this.NewItemForm.controls['Equivalent'].clearValidators();
    }

    this.NewItemForm.controls['Equivalent'].updateValueAndValidity();
  }  

  SetSNPBasedOnUOM(){
    if(this.NewItemForm.value.UnitOfMeasurement === "Pallet"){
      this.NewItemForm.patchValue({
        SNP:1
      })
    }
  }

  // SelectRegExp(op:number){
  //   switch(op){
  //     case 1:
  //       this.RegExpSelect[0] ? this.RegExpSelect[0] = false : this.RegExpSelect[0] = true;

  //       if(this.RegExpSelect[0]){
  //         this.NewItemForm.controls["LotRE"].enable();
  //       }else{
  //         this.NewItemForm.controls["LotRE"].disable();
  //       }

  //       this.NewItemForm.controls['LotRE'].updateValueAndValidity();
  //       break;
  //     case 2:
  //       this.RegExpSelect[1] ? this.RegExpSelect[1] = false : this.RegExpSelect[1] = true;

  //       if(this.RegExpSelect[1]){
  //         this.NewItemForm.controls["InvoiceRE"].enable();
  //       }else{
  //         this.NewItemForm.controls["InvoiceRE"].disable();
  //       }

  //       this.NewItemForm.controls['InvoiceRE'].updateValueAndValidity();
  //       break;
  //     case 3:
  //       this.RegExpSelect[2] ? this.RegExpSelect[2] = false : this.RegExpSelect[2] = true;

  //       if(this.RegExpSelect[2]){
  //         this.NewItemForm.controls["PurchaseOrderRE"].enable();
  //       }else{
  //         this.NewItemForm.controls["PurchaseOrderRE"].disable();
  //       }

  //       this.NewItemForm.controls['PurchaseOrderRE'].updateValueAndValidity();
  //       break;
  //     case 4:
  //       this.RegExpSelect[3] ? this.RegExpSelect[3] = false : this.RegExpSelect[3] = true;

  //       if(this.RegExpSelect[3]){
  //         this.NewItemForm.controls["PackingListRE"].enable();
  //       }else{
  //         this.NewItemForm.controls["PackingListRE"].disable();
  //       }

  //       this.NewItemForm.controls['PackingListRE'].updateValueAndValidity();
  //       break;
  //     case 5:
  //       this.RegExpSelect[4] ? this.RegExpSelect[4] = false : this.RegExpSelect[4] = true;

  //       if(this.RegExpSelect[4]){
  //         this.NewItemForm.controls["SerialNumberRE"].enable();
  //       }else{
  //         this.NewItemForm.controls["SerialNumberRE"].disable();
  //       }

  //       this.NewItemForm.controls['SerialNumberRE'].updateValueAndValidity();
  //       break;
  //     case 6:
  //       this.RegExpSelect[5] ? this.RegExpSelect[5] = false : this.RegExpSelect[5] = true;

  //       if(this.RegExpSelect[5]){
  //         this.NewItemForm.controls["RANRE"].enable();
  //       }else{
  //         this.NewItemForm.controls["RANRE"].disable();
  //       }

  //       this.NewItemForm.controls['RANRE'].updateValueAndValidity();
  //       break;
  //     default:
  //       this.RegExpSelect=[false,false,false,false,false,false];
  //       break;
  //   }
  // }

  SelectExpirationDate(){
    if(this.NewItemForm.value.ExpirationDate){
      this.NewItemForm.controls["ExpirationDateAlert"].enable()
      this.NewItemForm.controls["ExpirationDateAlert"].addValidators([Validators.required,Validators.min(7)]);

      this.NewItemForm.controls["ItemBlockingByExpiration"].enable()
      this.NewItemForm.controls["ItemBlockingByExpiration"].addValidators(Validators.required);
    }else{
      this.NewItemForm.controls["ExpirationDateAlert"].disable();
      this.NewItemForm.controls["ExpirationDateAlert"].clearValidators();

      this.NewItemForm.controls["ItemBlockingByExpiration"].disable();
      this.NewItemForm.controls["ItemBlockingByExpiration"].clearValidators();

      this.NewItemForm.patchValue({
        ExpirationDateAlert:0,
        ItemBlockingByExpiration:0
      });
    }

    this.NewItemForm.controls["ExpirationDateAlert"].updateValueAndValidity();
    this.NewItemForm.controls["ItemBlockingByExpiration"].updateValueAndValidity();
  }

  SelectWeight(){
    if(this.NewItemForm.value.Weight){
      this.NewItemForm.controls['WeightUnit'].enable();
      this.NewItemForm.controls['WeightUnit'].addValidators([Validators.required]);
    }else{
      this.NewItemForm.controls['WeightUnit'].disable();
      this.NewItemForm.controls['WeightUnit'].clearValidators();
      this.NewItemForm.patchValue({
        WeightUnit:"",
        TareWeight:0
      });
    }

    this.NewItemForm.controls['WeightUnit'].updateValueAndValidity();
  }

  SelectRAN(){
    if(this.NewItemForm.value.RAN){
      this.NewItemForm.patchValue({
        UnitOfMeasurement:"RAN"
      });
    }else{
      this.NewItemForm.patchValue({
        UnitOfMeasurement:""
      });
    }
  }
}
