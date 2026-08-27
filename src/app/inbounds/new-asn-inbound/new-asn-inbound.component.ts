import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service';
import { ReceiptPlanService } from '../../receipt-plan/Services/receipt-plan.service';
import { Customer } from '../../customer/Interfaces/customer';
import { User } from '../../shared/Interfaces/user';
import Swal from "sweetalert2";
import { FormGroup, FormControl, Validators } from '@angular/forms';
import moment from 'moment';
import { ReceiptPlan } from '../../receipt-plan/Interfaces/receipt-plan';
import { Inbound, InboundASNVMI, RemainingPiecesVMI } from '../Interfaces/inbound';
import { CatalogService } from '../../catalog/Services/catalog.service';
import { CatalogItems } from '../../catalog/Interfaces/catalog';
import { ConversionService } from '../../shared/Services/conversion.service';
import { LabelPallet } from '../Interfaces/inbound-pallet-in';
import { InboundService } from '../Services/inbound.service';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel';
import { PDFMakeService } from '../../shared/Services/pdfmake.service';

@Component({
  selector: 'app-new-asn-inbound',
  standalone: false,
  templateUrl: './new-asn-inbound.component.html',
  styleUrl: './new-asn-inbound.component.css',
})
export class NewASNInboundComponent implements OnInit {

  private router = inject(Router);
  private InboundsService = inject(InboundService);
  private CustomersService = inject(CustomerService);
  private ReceiptPlansService = inject(ReceiptPlanService);
  private CatalogsService = inject(CatalogService);
  private ConversionsService = inject(ConversionService);
  private PDFMakeServices = inject(PDFMakeService);

  ASNFolio:String='';
  Token:String = '';
  WarehouseName:String='';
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

  Labels:LabelPallet[]=[];
  InventoryFilter:[{}]=[{}];

  busqueda:any;
  pages:number[]=[1,1,1]
  itemsPerPage:number=20;
  PaletNumber:number = 1;
  PaletFolioNumber:number = 1;
  PaletsFolios:String[]=[];
  InitialFormValue:any;
  ReceiptPlanDetails:ReceiptPlan[]=[]; 
  PalletLength:number=0;

  NewInbounds:Inbound[]=[];
  InboundsToSave:Inbound[]=[];

  Item:CatalogItems={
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
  SelectedItem:CatalogItems={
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
  NewCatalogItems:CatalogItems[]=[];

  VariousItemsBand:Boolean=false;     
  
  NewOverageInboundForm = new FormGroup({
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
  
  OneInbound:Inbound={
    _id:"",
    InboundDate: "",
    InboundFolio: "",
    ASNFolio: "",
    ShipmentPlanFolio: "",
    Container: "",
    PalletFolio: "",
    ItemCode: 0,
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
    InitWeight: 0,
    InitWeightUnit: "",
    FinalWeight: 0,
    FinalWeightUnit: "",
    TareWeight: 0,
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
    ItemComment: "",
    Warehouse: "",
    Customer: "",
    UserEmployee_ID: 0,
    RegistrationDateAndTime: "",
    IMMEX: false,
    IMMEXValidity:"",
    JOB: '',
    CDN: '',
    Grade: "",
    Load: "",
    SlitWidth:0,
    SlitWidthUnit:"",
    Type: 0,
  }

  OverageItemBand:Boolean = false;
  QuantityOfRegisters:number=0;
  EndInbBtn:Boolean = false;

  NewInboundItemInfoConfirmation = new FormGroup({
    Container: new FormControl("",Validators.required),
    Invoice: new FormControl("",[Validators.required,Validators.pattern('^[0-9]{6}$')]),
    Load: new FormControl("",Validators.required),
    CDN: new FormControl({value:"",disabled:true}),
    SerialNumber: new FormControl({value:"",disabled:true}),
    busqueda: new FormControl({value:"",disabled:true})
  });

  NewVMIInboundForm = new FormGroup({
    Container: new FormControl("",Validators.required),
    Invoice: new FormControl({value:"",disabled:true},Validators.required),
    PalletFolio: new FormControl("",Validators.required),
    PartNumber: new FormControl({value:"",disabled:true},Validators.required),
    SNP: new FormControl({value:0,disabled:true}),
    Description: new FormControl({value:"",disabled:true}),
    Boxes: new FormControl({value:0,disabled:true}),
    Parts: new FormControl({value:0,disabled:true}),
    TotalParts: new FormControl({value:0,disabled:true},[Validators.required,Validators.min(1)])
  });

  RemainingPieces:number=0;

  VMIRemainigPieces:RemainingPiecesVMI[]=[];

  ASNVMIPartNumbers:InboundASNVMI[]=[];

  Today:string='';

  ngOnInit(): void {
    this.NewOverageInboundForm.patchValue({
      InboundDate: moment().format('YYYY-MM-DD')
    });

    this.Today = moment().format('YYYY-MM-DD')

    let AUXASNFolio = sessionStorage.getItem("ASNFolio");
    this.ASNFolio = AUXASNFolio ? AUXASNFolio : '';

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
    sessionStorage.removeItem("ASNInboundFolio");
    console.log("Quantity: ",this.ReceiptPlanDetails[0].Quantity);
    if(this.RemainingPieces>0){
      Swal.fire({
          title:"Advertencia",
          text:`No se a finalizado el recibo de este material, ${this.RemainingPieces} estan faltantes de confirmación de recibo, si regresa perderá el progreso que no se haya guardado, ¿Desea guardar su progreso y regresar?`,
          icon:"question",
          showCancelButton:true,
          cancelButtonText: "No",
          confirmButtonText:"Si"
      }).then((result)=>{
        if(result.isConfirmed){
          this.EndInboundButton();
        }else{
          this.router.navigate(['ReceiptPlan/ReceiptPlanList']);
        }
      })
    }else{
      this.router.navigate(['ReceiptPlan/ReceiptPlanList']);
    }
    
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        if(this.Customer.ShortName === "MOLITEC"){
          sessionStorage.setItem('ASNInboundFolio',"I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4))
          this.NewOverageInboundForm.patchValue({
            InboundFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4),
            PalletFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4) + "-" + String(this.PaletFolioNumber)
          });
        }else{
          sessionStorage.setItem('ASNInboundFolio',"I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
          this.NewOverageInboundForm.patchValue({
            InboundFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3),
            PalletFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3) + "-" + String(this.PaletFolioNumber)
          });
        }
        this.InitialFormValue = this.NewOverageInboundForm.value;
        this.GetASNDetails();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  ConvertWeights(){
    let Init, Final, Res:number =0;
    if(this.NewOverageInboundForm.value.InitWeightUnit === "kg"){
      Init = 1;
    }else if(this.NewOverageInboundForm.value.InitWeightUnit === "lb"){
      Init = 2;
    }else{
      Init = 3;
    }

    if(this.NewOverageInboundForm.value.FinalWeightUnit === "kg"){
      Final = 1;
    }else if(this.NewOverageInboundForm.value.FinalWeightUnit === "lb"){
      Final = 2;
    }else{
      Final = 3;
    }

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

    let PFW = this.ConversionsService.MassUnitConverter(Res,Number(this.NewOverageInboundForm.value.InitWeight));

    let FW = (Number(PFW.toFixed(2)) - Number(this.NewOverageInboundForm.value.TareWeight))
    
    
    this.NewOverageInboundForm.patchValue({
      FinalWeight: Number(FW.toFixed(2))
    });

  }
  
  GetASNDetails(){
    this.ReceiptPlansService.GetASNDetailsByFolio(this.ASNFolio,this.Token).subscribe({
      next:(resp)=>{
        this.ReceiptPlanDetails = resp.data;
        if(this.Customer.Type !== "VMI"){
          this.NewOverageInboundForm.patchValue({
            Container: this.ReceiptPlanDetails[0].Container.valueOf()
          });

          this.NewInboundItemInfoConfirmation.patchValue({
            Container: this.ReceiptPlanDetails[0].Container.valueOf()
          })
          this.SetNewInboundsTable();
        }else{
          this.ReceiptPlanDetails.forEach((element)=>{
            this.VMIRemainigPieces.push({PartNumber:structuredClone(element.PartNumber),Quantity:structuredClone(element.Quantity.valueOf())})
          });

          console.log("Quantity Clone: ",this.VMIRemainigPieces);

          this.NewOverageInboundForm.patchValue({
            InboundComment: this.ReceiptPlanDetails[0].ASNName.valueOf(),
            ItemComment: this.ReceiptPlanDetails[0]._id.valueOf()
          });          
          this.ReceiptPlansService.UpdateStageFromWMS(this.ReceiptPlanDetails[0].ASNName.valueOf(),1,this.Today,this.ASNVMIPartNumbers).subscribe({
            next:(resp)=>{
              console.log({resp});
            },error:(err)=>{
              console.log({err});
            }
          });
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

  GetCatalogByCustomer(){
    let Filter = {Customer:this.Customer.ShortName,Type:1,$or:[{Status:"ACTIVE"},{Status:"New Item"}]}
    this.CatalogsService.GetMaterialsOrProductsCatalogByCustomer(Filter,this.Token).subscribe({
      next:(resp)=>{
        this.Items = resp.data;
        this.AddValidatorsToForm(this.Item);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener el Catálogo","error");
      }
    })
  }  

  ResetToInitialState(){
    this.NewOverageInboundForm.controls["Container"].enable();
    this.NewOverageInboundForm.controls["Container"].addValidators(Validators.required);
    this.NewOverageInboundForm.controls["Container"].updateValueAndValidity();

    this.NewOverageInboundForm.controls["Status"].enable();
    this.NewOverageInboundForm.controls["Status"].addValidators(Validators.required);
    this.NewOverageInboundForm.controls["Status"].updateValueAndValidity();

    this.NewOverageInboundForm.controls["Code"].enable();
    this.NewOverageInboundForm.controls["SKU"].enable();
    this.NewOverageInboundForm.controls["EAN"].enable();
    this.NewOverageInboundForm.controls["RAN"].enable();
    this.NewOverageInboundForm.controls["PartNumber"].enable();
    this.NewOverageInboundForm.controls["PalletFolio"].enable();
    this.NewOverageInboundForm.controls["SNP"].enable();
    this.NewOverageInboundForm.controls["QuantityUnit"].enable();

    this.NewOverageInboundForm.controls["Description"].disable();
    // this.NewOverageInboundForm.controls["Invoice"].disable();
    // this.NewOverageInboundForm.controls["Lot"].disable();
    // this.NewOverageInboundForm.controls["PackingList"].disable();
    this.NewOverageInboundForm.controls["SerialNumber"].disable();
    this.NewOverageInboundForm.controls["Origin"].disable();
    this.NewOverageInboundForm.controls["Destination"].disable();
    this.NewOverageInboundForm.controls["InitWeightUnit"].disable();
    this.NewOverageInboundForm.controls["InitWeight"].disable();
    this.NewOverageInboundForm.controls["FinalWeightUnit"].disable();
    this.NewOverageInboundForm.controls["FinalWeight"].disable();
    this.NewOverageInboundForm.controls["ExpirationDate"].disable();
    this.NewOverageInboundForm.controls["ManufatureDate"].disable();
    // this.NewOverageInboundForm.controls["PurchaseOrder"].disable();
    this.NewOverageInboundForm.controls["PartsQuantity"].disable();
    this.NewOverageInboundForm.controls["BoxesQuantity"].disable();
    this.NewOverageInboundForm.controls["JOB"].disable();
    // this.NewOverageInboundForm.controls["CDN"].disable();

    this.NewOverageInboundForm.controls["Code"].reset();
    this.NewOverageInboundForm.controls["SKU"].reset();
    this.NewOverageInboundForm.controls["EAN"].reset();
    this.NewOverageInboundForm.controls["RAN"].reset();

    this.NewOverageInboundForm.controls["Description"].reset();
    this.NewOverageInboundForm.controls["SNP"].reset();
    this.NewOverageInboundForm.controls["SNP"].updateValueAndValidity();
    // this.NewOverageInboundForm.controls["Invoice"].reset();
    // this.NewOverageInboundForm.controls["Lot"].reset();
    // this.NewOverageInboundForm.controls["PackingList"].reset();
    this.NewOverageInboundForm.controls["SerialNumber"].reset();
    this.NewOverageInboundForm.controls["Origin"].reset();
    this.NewOverageInboundForm.controls["Destination"].reset();
    this.NewOverageInboundForm.controls["InitWeightUnit"].reset();
    this.NewOverageInboundForm.controls["InitWeight"].reset();
    this.NewOverageInboundForm.controls["FinalWeightUnit"].reset();
    this.NewOverageInboundForm.controls["FinalWeight"].reset();
    this.NewOverageInboundForm.controls["ExpirationDate"].reset();
    this.NewOverageInboundForm.controls["ManufatureDate"].reset();
    // this.NewOverageInboundForm.controls["PurchaseOrder"].reset();
    this.NewOverageInboundForm.controls["PartsQuantity"].reset();
    this.NewOverageInboundForm.controls["BoxesQuantity"].reset();
    this.NewOverageInboundForm.controls["JOB"].reset();
    // this.NewOverageInboundForm.controls["CDN"].reset();
  }
  
  ValidateVMIContainer(){
    if(this.NewVMIInboundForm.value.Container !== ""){
      this.NewVMIInboundForm.controls["Invoice"].enable();
      this.NewVMIInboundForm.controls["Invoice"].addValidators(Validators.required);
      this.NewVMIInboundForm.controls["Invoice"].updateValueAndValidity();
    }else{
      this.NewVMIInboundForm.controls["Invoice"].disable();
      this.NewVMIInboundForm.controls["Invoice"].clearValidators()
      this.NewVMIInboundForm.controls["Invoice"].updateValueAndValidity();
    }
  }

  ValidateVMIInvoice(){
    if(this.NewVMIInboundForm.value.Invoice !== ""){
      this.NewVMIInboundForm.controls["PartNumber"].enable();
      this.NewVMIInboundForm.controls["PartNumber"].addValidators(Validators.required);
      this.NewVMIInboundForm.controls["PartNumber"].updateValueAndValidity();
    }else{
      this.NewVMIInboundForm.controls["PartNumber"].disable();
      this.NewVMIInboundForm.controls["PartNumber"].clearValidators()
      this.NewVMIInboundForm.controls["PartNumber"].updateValueAndValidity();
    }
  }

  UpdateTotalParts(){
    console.log("Boxes: ",this.NewOverageInboundForm.value.BoxesQuantity);
    console.log("Parts: ",this.NewOverageInboundForm.value.PartsQuantity);
    console.log("SNP: ",this.Item.SNP);
    console.log("Total: ",(Number(this.NewOverageInboundForm.value.BoxesQuantity)*this.Item.SNP.valueOf()) + Number(this.NewOverageInboundForm.value.PartsQuantity));
    this.NewOverageInboundForm.patchValue({
      TotalQuantity: (Number(this.NewOverageInboundForm.value.BoxesQuantity)*this.Item.SNP.valueOf()) + Number(this.NewOverageInboundForm.value.PartsQuantity)
    })
  }

  AddValidatorsToForm(Item:CatalogItems){
    this.Item = Item;
    let index = this.VMIRemainigPieces.findIndex((element)=> element.PartNumber === this.Item.PartNumber);
    this.RemainingPieces = this.VMIRemainigPieces[index].Quantity;
    
    this.NewOverageInboundForm.patchValue({
      Code: Item.Code.valueOf(),
      SNP: Item.SNP.valueOf(),
      TareWeight: (Item.TareWeight===0 ||Item.TareWeight===null) ? 0 :Item.TareWeight.valueOf(),
      SlitWidth: (Item.SlitWidth === 0 || Item.SlitWidth === undefined) ? 0 : Item.SlitWidth.valueOf(),
      SlitWidthUnit: (Item.SlitWidthUnit === "" || Item.SlitWidthUnit === "N/A" || Item.SlitWidthUnit === undefined || Item.SlitWidthUnit === null) ? "" : Item.SlitWidthUnit.valueOf() 
    });

    this.NewOverageInboundForm.controls["TotalQuantity"].addValidators([Validators.required,Validators.min(1)]);
    this.NewOverageInboundForm.controls["TotalQuantity"].updateValueAndValidity()


    if(Item.SKU){
      this.NewOverageInboundForm.controls["SKU"].enable();
      this.NewOverageInboundForm.controls["SKU"].addValidators(Validators.required);
      this.NewOverageInboundForm.patchValue({
        SKU:Item.SKU.valueOf()
      });
      this.NewOverageInboundForm.controls["SKU"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["SKU"].disable();
    }

    if(Item.EAN!==""){
      this.NewOverageInboundForm.controls["EAN"].enable();
      this.NewOverageInboundForm.controls["EAN"].addValidators(Validators.required);
      this.NewOverageInboundForm.patchValue({
        EAN:Item.EAN.valueOf()
      });
      this.NewOverageInboundForm.controls["EAN"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["EAN"].disable();
    }

    if(Item.RAN){
      this.NewOverageInboundForm.controls["RAN"].enable();
      this.NewOverageInboundForm.controls["RAN"].addValidators(Validators.required);
      if(Item.RANREBand){
        this.NewOverageInboundForm.controls["RAN"].addValidators(Validators.pattern(Item.RANRE.valueOf()));
      }
      this.NewOverageInboundForm.controls["RAN"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["RAN"].disable();
    }

    if(Item.JOB){
      this.NewOverageInboundForm.controls["JOB"].enable();
      this.NewOverageInboundForm.controls["JOB"].addValidators(Validators.required);

      this.NewOverageInboundForm.controls["JOB"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["JOB"].disable();
    }

    if(Item.CDN){
      this.NewOverageInboundForm.controls["CDN"].enable();
      this.NewOverageInboundForm.controls["CDN"].addValidators(Validators.required);

      this.NewOverageInboundForm.controls["CDN"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["CDN"].disable();
    }

    if(Item.PartNumber!==""){
      this.NewOverageInboundForm.controls["PartNumber"].enable();
      this.NewOverageInboundForm.controls["PartNumber"].addValidators(Validators.required);
      this.NewOverageInboundForm.patchValue({
        PartNumber:Item.PartNumber.valueOf()
      });
      this.NewOverageInboundForm.controls["PartNumber"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["PartNumber"].disable();
    }

    if(Item.Description!==""){
      this.NewOverageInboundForm.controls["Description"].enable();
      this.NewOverageInboundForm.controls["Description"].addValidators(Validators.required);
      this.NewOverageInboundForm.patchValue({
        Description:Item.Description.valueOf()
      });

      this.NewOverageInboundForm.controls["Description"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["Description"].disable();
    }

    if(Item.Invoice){
      this.NewOverageInboundForm.controls["Invoice"].enable();
      this.NewOverageInboundForm.controls["Invoice"].addValidators(Validators.required);
      if(Item.InvoiceREBand){
        this.NewOverageInboundForm.controls["Invoice"].addValidators(Validators.pattern(Item.InvoiceRE.valueOf()));
      }
      this.NewOverageInboundForm.controls["Invoice"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["Invoice"].disable();
    }

    if(Item.Lot){
      this.NewOverageInboundForm.controls["Lot"].enable();
      this.NewOverageInboundForm.controls["Lot"].addValidators(Validators.required);
      if(Item.LotREBand){
        this.NewOverageInboundForm.controls["Lot"].addValidators(Validators.pattern(Item.LotRE.valueOf()));
      }
      this.NewOverageInboundForm.controls["Lot"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["Lot"].disable();
    }

    if(Item.PackingList){
      this.NewOverageInboundForm.controls["PackingList"].enable();
      this.NewOverageInboundForm.controls["PackingList"].addValidators(Validators.required);
      if(Item.PackingListREBand){
        this.NewOverageInboundForm.controls["PackingList"].addValidators(Validators.pattern(Item.PackingListRE.valueOf()));
      }
      this.NewOverageInboundForm.controls["PackingList"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["PackingList"].disable();
    }

    if(Item.SerialNumber){
      this.NewOverageInboundForm.controls["SerialNumber"].enable();
      this.NewOverageInboundForm.controls["SerialNumber"].addValidators(Validators.required);
      if(Item.SerialNumberREBand){
        this.NewOverageInboundForm.controls["SerialNumber"].addValidators(Validators.pattern(Item.SerialNumberRE.valueOf()));
      }
      this.NewOverageInboundForm.controls["SerialNumber"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["SerialNumber"].disable();
    }

    console.log("Purchase Order: ",Item.PurchaseOrder);
    if(Item.PurchaseOrder){
      this.NewOverageInboundForm.controls["PurchaseOrder"].enable();
      this.NewOverageInboundForm.controls["PurchaseOrder"].addValidators(Validators.required);
      if(Item.PurchaseOrderREBand){
        this.NewOverageInboundForm.controls["PurchaseOrder"].addValidators(Validators.pattern(Item.PurchaseOrderRE.valueOf()));
      }
      this.NewOverageInboundForm.controls["PurchaseOrder"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["PurchaseOrder"].disable();
    }

    if(Item.ExpirationDate){
      this.NewOverageInboundForm.controls["ExpirationDate"].enable();
      this.NewOverageInboundForm.controls["ExpirationDate"].addValidators(Validators.required);

      this.NewOverageInboundForm.controls["ExpirationDate"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["ExpirationDate"].disable();
    }

    if(Item.ManufactureDate){
      this.NewOverageInboundForm.controls["ManufatureDate"].enable();
      this.NewOverageInboundForm.controls["ManufatureDate"].addValidators(Validators.required);

      this.NewOverageInboundForm.controls["ManufatureDate"].updateValueAndValidity();
    }else{
      this.NewOverageInboundForm.controls["ManufatureDate"].disable();
    }

    if(Item.Weight){
      this.NewOverageInboundForm.controls["InitWeight"].enable();
      this.NewOverageInboundForm.controls["InitWeightUnit"].enable();
      this.NewOverageInboundForm.controls["FinalWeight"].enable();
      this.NewOverageInboundForm.controls["FinalWeightUnit"].enable();
      this.NewOverageInboundForm.controls["TareWeight"].enable();
      this.NewOverageInboundForm.controls["InitWeight"].addValidators([Validators.required,Validators.min(1)]);
      this.NewOverageInboundForm.controls["InitWeight"].updateValueAndValidity();
      this.NewOverageInboundForm.patchValue({
        InitWeightUnit: "kg",
        FinalWeightUnit: Item.WeightUnit.valueOf()
      });
    }else{
      this.NewOverageInboundForm.controls["InitWeight"].disable();
      this.NewOverageInboundForm.controls["InitWeightUnit"].disable();
      this.NewOverageInboundForm.controls["FinalWeight"].disable();
      this.NewOverageInboundForm.controls["FinalWeightUnit"].disable();
      this.NewOverageInboundForm.controls["TareWeight"].disable();
    }

    if(Item.Origin){
      this.NewOverageInboundForm.controls["Origin"].enable();
    }else{
      this.NewOverageInboundForm.controls["Origin"].disable();
    }

    if(Item.Destination){
      this.NewOverageInboundForm.controls["Destination"].enable();
    }else{
      this.NewOverageInboundForm.controls["Destination"].disable();
    }

    if(Item.UnitOfMeasurement === "Pallet"){
      this.NewOverageInboundForm.controls["BoxesQuantity"].disable();
      this.NewOverageInboundForm.controls["PartsQuantity"].disable();
    }else if(Item.UnitOfMeasurement === "Box"){
      this.NewOverageInboundForm.controls["BoxesQuantity"].enable();
      this.NewOverageInboundForm.controls["BoxesQuantity"].updateValueAndValidity();

      this.NewOverageInboundForm.controls["PartsQuantity"].disable();
    }else if(Item.UnitOfMeasurement === "RAN"){
      this.NewOverageInboundForm.controls["BoxesQuantity"].enable();
      this.NewOverageInboundForm.patchValue({
        BoxesQuantity:1
      });
      this.NewOverageInboundForm.controls["PartsQuantity"].disable();
    }else{
      this.NewOverageInboundForm.controls["BoxesQuantity"].enable();
      this.NewOverageInboundForm.controls["BoxesQuantity"].updateValueAndValidity();

      this.NewOverageInboundForm.controls["PartsQuantity"].enable();
      this.NewOverageInboundForm.controls["PartsQuantity"].updateValueAndValidity();
    }

    if(this.Customer.Type === 'VMI'){
      this.NewOverageInboundForm.controls["PartsQuantity"].enable();
      // this.NewOverageInboundForm.controls["PartsQuantity"].addValidators(Validators.required);
      this.NewOverageInboundForm.controls["PartsQuantity"].updateValueAndValidity();

      this.NewOverageInboundForm.controls["BoxesQuantity"].enable();
      // this.NewOverageInboundForm.controls["BoxesQuantity"].addValidators(Validators.required);
      this.NewOverageInboundForm.controls["BoxesQuantity"].updateValueAndValidity();
    }

  //   /*0*/this.Settings.push(this.NewOverageInboundForm.controls["Invoice"].enabled ? true : false);
  //   /*1*/this.Settings.push(this.NewOverageInboundForm.controls["Lot"].enabled ? true : false);
  //   /*2*/this.Settings.push(this.NewOverageInboundForm.controls["PackingList"].enabled ? true : false);
  //   /*3*/this.Settings.push(this.NewOverageInboundForm.controls["SerialNumber"].enabled ? true : false);
  //   /*4*/this.Settings.push(this.NewOverageInboundForm.controls["Origin"].enabled ? true : false);
  //   /*5*/this.Settings.push(this.NewOverageInboundForm.controls["Destination"].enabled ? true : false);
  //   /*6*/this.Settings.push(this.NewOverageInboundForm.controls["ExpirationDate"].enabled ? true : false);
  //   /*7*/this.Settings.push(this.NewOverageInboundForm.controls["ManufatureDate"].enabled ? true : false);
  //   /*8*/this.Settings.push(this.NewOverageInboundForm.controls["InitWeight"].enabled ? true : false);
  //   /*9*/this.Settings.push(this.NewOverageInboundForm.controls["PurchaseOrder"].enabled ? true : false);
  //  /*10*/this.Settings.push(this.NewOverageInboundForm.controls["JOB"].enabled ? true : false);
  //  /*11*/this.Settings.push(this.NewOverageInboundForm.controls["CDN"].enabled ? true : false);

  //   this.SettingsFlag=false;
  } 

  UpdateTotalPartsFromVMIInbound(){
    this.NewVMIInboundForm.patchValue({
      TotalParts: ((Number(this.NewVMIInboundForm.value.Boxes)*this.Item.SNP.valueOf())+Number(this.NewVMIInboundForm.value.Parts))
    })
  }

  GetItemFromCatalogBySKU(){
    this.CatalogsService.GetMaterialsOrProductsCatalogBySKU(this.Customer.ShortName,Number(this.NewOverageInboundForm.value.SKU),this.Token).subscribe({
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
    if(this.NewOverageInboundForm.controls["EAN"].disabled || this.NewOverageInboundForm.value.EAN === ""){

      let AuxInboundFolio = sessionStorage.getItem('ASNInboundFolio');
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
      // this.Settings=[];
      // this.SettingsFlag=true;
      let AuxFormDate = String(this.NewOverageInboundForm.value.InboundDate);
      this.NewOverageInboundForm.patchValue({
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

    this.CatalogsService.GetMaterialsOrProductsCatalogByEAN(this.Customer.ShortName,String(this.NewOverageInboundForm.value.EAN),this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          // Swal.fire({
          //   title:"Error",
          //   text:"No se encontro ningun Item del Catálogo con el EAN indicado, ¿desea registrarlo?",
          //   icon:"warning",
          //   showCancelButton:true,
          //   cancelButtonText:"No Añadir",
          //   confirmButtonText:"Añadir"
          // }).then((result) =>{
          //   if(result.isConfirmed){
          //     this.NewItemForm.reset({EAN: this.NewOverageInboundForm.value.EAN,PartNumber: "",Description: "",SNP:0,ExpirationDate:false,Category:"B"});
          //     // this.NewItemForm.patchValue({EAN: this.NewOverageInboundForm.value.EAN});
          //     this.NewItemBand=true;
          //   }
          // });  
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
              this.AddValidatorsToForm(this.Item);
            }else if(result.isDenied){
              // this.NewItemForm.reset({EAN: String(this.Item.EAN), Description: String(this.Item.Description),SNP:0,ExpirationDate:false,Category:String(this.Item.Category)});
              // // this.NewItemForm.patchValue({EAN: String(this.Item.EAN), Description: String(this.Item.Description),Category:String(this.Item.Category)});
              // this.NewItemBand=true;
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
    })
  }

  GetItemFromCatalogByPartNumber(){
    if(this.NewOverageInboundForm.controls["PartNumber"].disabled || this.NewOverageInboundForm.value.PartNumber === ""){

      let AuxInboundFolio = sessionStorage.getItem('ASNInboundFolio');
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
      // this.Settings=[];
      // this.SettingsFlag=true;
      let AuxFormDate = String(this.NewOverageInboundForm.value.InboundDate);
      this.NewOverageInboundForm.patchValue({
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

    this.CatalogsService.GetMaterialsOrProductsCatalogByPartNumber(this.Customer.ShortName,String(this.NewOverageInboundForm.value.PartNumber),this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          // Swal.fire({
          //   title:"Error",
          //   text:"No se encontro ningun Item del Catálogo con el N°. de Parte indicado, ¿desea registrarlo?",
          //   icon:"warning",
          //   showCancelButton:true,
          //   cancelButtonText:"No Añadir",
          //   confirmButtonText:"Añadir"
          // }).then((result) =>{
          //   if(result.isConfirmed){
          //     this.NewItemForm.reset({EAN: "",PartNumber:this.NewOverageInboundForm.value.PartNumber, Description: "",SNP:0,ExpirationDate:false,Category:"A"});
          //     // this.NewItemForm.patchValue({EAN: this.NewOverageInboundForm.value.EAN});
          //     this.NewItemBand=true;
          //   }
          // });
        }else if(resp.status === 200 && resp.data.length===1){
          this.Item = resp.data[0];
          let index = this.VMIRemainigPieces.findIndex((element)=> element.PartNumber === this.Item.PartNumber);
          this.RemainingPieces = this.VMIRemainigPieces[index].Quantity;
          
          console.log(this.Item);
          this.AddValidatorsToForm(this.Item);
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

  GetItemFromCatalogByCode(Code:Number){
    this.CatalogsService.GetMaterialsOrProductsCatalogByCode(this.Customer.ShortName,Code,this.Token).subscribe({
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
    })
  }  

  FormatStringDate(Date:string){
    return (Date === "N/A" ? "N/A" :moment(Date).format("DD/MM/YYYY"));
  }

  SetNewInboundsTable(){
    let PalletNumbers:String[]=[];
    this.ReceiptPlanDetails.forEach((element)=>{

      if(!PalletNumbers.includes(element.UserPalletNumber)){
        PalletNumbers.push(element.UserPalletNumber);
      }

      this.NewInbounds.push({
        _id:"",
        InboundDate: String(this.NewOverageInboundForm.value.InboundDate),
        InboundFolio: String(this.NewOverageInboundForm.value.InboundFolio),
        ASNFolio: this.ASNFolio,
        ShipmentPlanFolio:"N/A",
        Container: String(this.NewOverageInboundForm.value.Container),
        PalletFolio:String(this.NewOverageInboundForm.value.InboundFolio)+"-"+String(Number((PalletNumbers.indexOf(element.UserPalletNumber)))+1),
        ItemCode: element.ItemCode,
        SKU: element.SKU,
        EAN: element.EAN,
        RAN: element.RAN,
        PartNumber: element.PartNumber,
        Equivalent: element.Equivalent,
        UnitOfMeasurement: element.UnitOfMeasurement,
        Description: element.Description,
        SNP: element.SNP,
        PalletNumber:Number((PalletNumbers.indexOf(element.UserPalletNumber)))+1,
        UserPalletNumber: element.UserPalletNumber,
        Invoice: element.Invoice,
        Lot: element.Lot,
        PackingList: element.PackingList,
        SerialNumber: element.SerialNumber,
        Origin: element.Origin,
        Destination: element.Destination,
        InitWeight: element.InitWeight,
        InitWeightUnit: element.InitWeightUnit,
        FinalWeight: element.FinalWeight,
        FinalWeightUnit: element.FinalWeightUnit,
        TareWeight: element.TareWeight,
        ExpirationDate: (element.ExpirationDate === "" || element.ExpirationDate === null ? "N/A" : element.ExpirationDate),
        ManufatureDate: (element.ManufatureDate === "" || element.ManufatureDate === null ? "N/A" : element.ManufatureDate),
        ExpirationDateAlert: 0,
        ItemBlockingByExpiration: 0,
        PurchaseOrder: element.PurchaseOrder,
        Status:"Pending",
        BoxesQuantity:0,
        PartsQuantity:0,
        TotalQuantity: element.Quantity,
        InboundComment:"",
        ItemComment:element._id,
        Warehouse: this.WarehouseName,
        Customer: this.Customer.ShortName,
        UserEmployee_ID: this.User.Employee_ID,
        RegistrationDateAndTime:"",
        IMMEX: element.IMMEX,
        IMMEXValidity:"",
        JOB: element.JOB,
        CDN: element.CDN,
        Grade: element.Grade,
        Load: element.Load,
        SlitWidth:element.SlitWidth,
        SlitWidthUnit:element.SlitWidthUnit,
        Type: 1
      })

      if(!this.PaletsFolios.includes(String(this.NewOverageInboundForm.value.InboundFolio)+"-"+String(Number((PalletNumbers.indexOf(element.UserPalletNumber)))+1))){
        this.PaletsFolios.push(String(String(this.NewOverageInboundForm.value.InboundFolio)+"-"+String(Number((PalletNumbers.indexOf(element.UserPalletNumber)))+1)));
      }

    });
  }

  RowBackgroundColor(Status:String){
    let Color;

    switch(Status){
      case "Pending": case "New":
        Color = '#E0C760';
        break;
      case "OK":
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

  ValidateData(){
    let SNP = Number(this.NewOverageInboundForm.value.SNP);
    let BoxQuantity = this.NewOverageInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.BoxesQuantity);
    let PartsQuantity = this.NewOverageInboundForm.controls["PartsQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.PartsQuantity);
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

    for(let i=0;i<this.NewInbounds.length;i++){
      if(this.NewInbounds[i].Status === 'Pending' && this.NewInbounds[i].UserPalletNumber === String(this.NewOverageInboundForm.value.PalletNumber) && this.NewInbounds[i].PartNumber === String(this.NewOverageInboundForm.value.PartNumber) && this.NewInbounds[i].Lot === String(this.NewOverageInboundForm.value.Lot) && this.NewInbounds[i].Load === String(this.NewOverageInboundForm.value.Load) && this.NewInbounds[i].SerialNumber === String(this.NewOverageInboundForm.value.SerialNumber)){
        this.NewInbounds[i].Status = "OK";
        if(this.Labels.length<1){
          Aux.InboundDate = String(this.NewOverageInboundForm.value.InboundDate);
          Aux.PalletFolio = String(this.NewOverageInboundForm.value.PalletFolio);
          Aux.Container = String(this.NewOverageInboundForm.value.Container);
          Aux.PalletNumber = String(this.NewOverageInboundForm.value.PalletNumber);
          Aux.Tare = Number(this.NewOverageInboundForm.value.TareWeight);
          Aux.WeightUnit = String(this.NewOverageInboundForm.value.FinalWeightUnit);
          Aux.IMMEX = Boolean(this.Item.IMMEX);
          Aux.Load = String(this.NewOverageInboundForm.value.Load);
          Aux.Grade = String(this.NewOverageInboundForm.value.Grade);
          Aux.SlitWidth = Number(this.Item.SlitWidth);
          Aux.SlitWidthUnit = String(this.Item.SlitWidthUnit);
          Aux.Total = (SNP*BoxQuantity)+PartsQuantity;
          (this.NewOverageInboundForm.controls["Invoice"].disabled ? '' : Aux.Invoice.push(String(this.NewOverageInboundForm.value.Invoice)));
          (this.NewOverageInboundForm.controls["PartNumber"].disabled ? '' : Aux.PartNumber.push(String(this.NewOverageInboundForm.value.PartNumber)));
          (this.NewOverageInboundForm.controls["Equivalent"].disabled ? '' : Aux.Equivalent.push(String(this.NewOverageInboundForm.value.Equivalent)));
          (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? '' : Aux.SerialNumber.push(String(this.NewOverageInboundForm.value.SerialNumber)));
          (this.NewOverageInboundForm.controls["InitWeight"].disabled ? '' : Aux.NetWeight = Number(this.NewOverageInboundForm.value.FinalWeight));
          (this.NewOverageInboundForm.controls["Origin"].disabled ? '' : Aux.Origin = String(this.NewOverageInboundForm.value.Origin));
          (this.NewOverageInboundForm.controls["Destination"].disabled ? '' : Aux.Destination = String(this.NewOverageInboundForm.value.Destination));
          (this.NewOverageInboundForm.controls["Lot"].disabled ? '' : Aux.Lot.push(String(this.NewOverageInboundForm.value.Lot)));
          (this.NewOverageInboundForm.controls["PackingList"].disabled ? '' : Aux.PackingList = String(this.NewOverageInboundForm.value.PackingList));
          (this.NewOverageInboundForm.controls["Description"].disabled ? '' : Aux.Description.push(String(this.NewOverageInboundForm.value.Description)));
          (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? '' : Aux.ManufactureDate.push(String(this.NewOverageInboundForm.value.ManufatureDate)));
          (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? '' : Aux.ExpirationDate.push(String(this.NewOverageInboundForm.value.ExpirationDate)));
          (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? '' : Aux.PurchaseOrder.push(String(this.NewOverageInboundForm.value.PurchaseOrder)));

          this.Labels.push(Aux);
        }else{
          let exist=false;
          for(let i=0;i<this.Labels.length;i++){
            if(this.Labels[i].PalletFolio === String(this.NewOverageInboundForm.value.PalletFolio)){
              exist = true;
              Aux.Total += (SNP*BoxQuantity)+PartsQuantity;
              (this.NewOverageInboundForm.controls["Invoice"].disabled ? '' : this.Labels[i].Invoice.push(String(this.NewOverageInboundForm.value.Invoice)));
              (this.NewOverageInboundForm.controls["PartNumber"].disabled ? '' : this.Labels[i].PartNumber.push(String(this.NewOverageInboundForm.value.PartNumber)));
              (this.NewOverageInboundForm.controls["Equivalent"].disabled ? '' : this.Labels[i].Equivalent.push(String(this.NewOverageInboundForm.value.Equivalent)));
              (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? '' : this.Labels[i].SerialNumber.push(String(this.NewOverageInboundForm.value.SerialNumber)));
              (this.NewOverageInboundForm.controls["Lot"].disabled ? '' : this.Labels[i].Lot.push(String(this.NewOverageInboundForm.value.Lot)));
              (this.NewOverageInboundForm.controls["Description"].disabled ? '' : this.Labels[i].Description.push(String(this.NewOverageInboundForm.value.Description)));
              (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? '' : this.Labels[i].ManufactureDate.push(String(this.NewOverageInboundForm.value.ManufatureDate)));
              (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? '' : this.Labels[i].ExpirationDate.push(String(this.NewOverageInboundForm.value.ExpirationDate)));
              (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? '' : this.Labels[i].PurchaseOrder.push(String(this.NewOverageInboundForm.value.PurchaseOrder)));
              break;
            }
          }

          if(!exist){
            Aux.InboundDate = String(this.NewOverageInboundForm.value.InboundDate);
            Aux.PalletFolio = String(this.NewOverageInboundForm.value.PalletFolio);
            Aux.Container = String(this.NewOverageInboundForm.value.Container);
            Aux.PalletNumber = String(this.NewOverageInboundForm.value.PalletNumber);
            Aux.Tare = Number(this.NewOverageInboundForm.value.TareWeight);
            Aux.WeightUnit = String(this.NewOverageInboundForm.value.FinalWeightUnit);
            Aux.IMMEX = Boolean(this.Item.IMMEX);
            Aux.Load = String(this.NewOverageInboundForm.value.Load);
            Aux.Grade = String(this.NewOverageInboundForm.value.Grade);
            Aux.SlitWidth = Number(this.Item.SlitWidth);
            Aux.SlitWidthUnit = String(this.Item.SlitWidthUnit);
            Aux.Total = (SNP*BoxQuantity)+PartsQuantity;
            (this.NewOverageInboundForm.controls["Invoice"].disabled ? '' : Aux.Invoice.push(String(this.NewOverageInboundForm.value.Invoice)));
            (this.NewOverageInboundForm.controls["PartNumber"].disabled ? '' : Aux.PartNumber.push(String(this.NewOverageInboundForm.value.PartNumber)));
            (this.NewOverageInboundForm.controls["Equivalent"].disabled ? '' : Aux.Equivalent.push(String(this.NewOverageInboundForm.value.Equivalent)));
            (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? '' : Aux.SerialNumber.push(String(this.NewOverageInboundForm.value.SerialNumber)));
            (this.NewOverageInboundForm.controls["InitWeight"].disabled ? '' : Aux.NetWeight = Number(this.NewOverageInboundForm.value.FinalWeight));
            (this.NewOverageInboundForm.controls["Origin"].disabled ? '' : Aux.Origin = String(this.NewOverageInboundForm.value.Origin));
            (this.NewOverageInboundForm.controls["Destination"].disabled ? '' : Aux.Destination = String(this.NewOverageInboundForm.value.Destination));
            (this.NewOverageInboundForm.controls["Lot"].disabled ? '' : Aux.Lot.push(String(this.NewOverageInboundForm.value.Lot)));
            (this.NewOverageInboundForm.controls["PackingList"].disabled ? '' : Aux.PackingList = String(this.NewOverageInboundForm.value.PackingList));
            (this.NewOverageInboundForm.controls["Description"].disabled ? '' : Aux.Description.push(String(this.NewOverageInboundForm.value.Description)));
            (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? '' : Aux.ManufactureDate.push(String(this.NewOverageInboundForm.value.ManufatureDate)));
            (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? '' : Aux.ExpirationDate.push(String(this.NewOverageInboundForm.value.ExpirationDate)));
            (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? '' : Aux.PurchaseOrder.push(String(this.NewOverageInboundForm.value.PurchaseOrder)));

            this.Labels.push(Aux);
          }
        }
      }
    }
  }

  SkipASNInboundValidation(){
    this.InboundsService.CreateNewInbounds(this.NewInbounds,this.InventoryFilter,this.Customer.Type,this.Token).subscribe({
      next:(resp)=>{
        CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inbound Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.WarehouseName]],this.NewInbounds, this.NewInbounds[0].InboundFolio.valueOf());
        // this.EndInbound();
        // this.InboundsToSave=[];
        // this.InventoryFilter=[{}];
        Swal.fire("Notificación","Se guardo la entrada de manera satisfactoria","success");
      },error:(err)=>{
        if(err.status===422){
          Swal.fire("Error","Ocurrio un error al guardar en la base de datos","error");
        }else{
          Swal.fire('Error',"Algo impide que se almacene la entrada","error");
        }
      }
    })
  }

  ChangeItemsPerPage(){
    this.itemsPerPage = Number(this.NewOverageInboundForm.value.itemsPerPage);
  }

  SelecteInboundForDetails(ItemSelected:Inbound){
    this.OneInbound = ItemSelected;
  }

  FoundSerialNumberOnInbounds(){
    console.log("FoundSerialNumberOnInbounds");
    if(this.NewInboundItemInfoConfirmation.invalid || this.NewInboundItemInfoConfirmation.value.SerialNumber === ""){
      Swal.fire("Error","Faltan datos para realizar el recibo, ingreselos para poder continuar","warning");
      return;
    }

    let Item:Inbound,Index,SerialNumber:String="";
    if(String(this.NewInboundItemInfoConfirmation.value.SerialNumber)[0] === "M" || String(this.NewInboundItemInfoConfirmation.value.SerialNumber)[0] === "m"){
      SerialNumber = String(this.NewInboundItemInfoConfirmation.value.SerialNumber).slice(1);
    }else{
      SerialNumber = String(this.NewInboundItemInfoConfirmation.value.SerialNumber);
    }

    if(SerialNumber !== ""){
      Index = this.NewInbounds.findIndex(element => element.SerialNumber === SerialNumber && element.UserPalletNumber.valueOf() === String(this.busqueda));
      if(Index < 0){
        Swal.fire("Advertencia",`El serial ingresado no pertenece a la Pallet en proceso (${this.busqueda})`,"warning");
        return;
      }
      Item = this.NewInbounds[Index];
      console.log("Item: ",Item);
      this.NewInboundItemInfoConfirmation.patchValue({
        SerialNumber:""
      });
      this.ReceiptOneLine(Item);
    }else{
      Swal.fire("Error","Se ingreso un dato que no genero ningun resultado","error");
    }
  }

  ReceiptOneLine(Item:Inbound){
    console.log("ReceiptOneLine");
    if(this.NewInboundItemInfoConfirmation.invalid){
      Swal.fire("Error","Faltan datos para realizar el recibo, ingreselos para poder continuar","warning");
      return;
    }

    let SerialNumberExistInInbounds = this.NewInbounds.some((element)=>element.SerialNumber === Item.SerialNumber && element.Status === 'OK');

    if(SerialNumberExistInInbounds){
      Swal.fire("Advertencia","El número serial ingresado se registro previamente","warning");
      return;
    }
    
    let PalletInProcess = this.NewInbounds.filter((element)=> element.UserPalletNumber.valueOf() === String(this.busqueda));
    let index = PalletInProcess.findIndex(item => item === Item);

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
      Aux.InboundDate = String(this.NewOverageInboundForm.value.InboundDate);
      Aux.PalletFolio = Item.PalletFolio;
      Aux.Container = Item.Container;
      Aux.PalletNumber = Item.UserPalletNumber;
      Aux.Tare = Item.TareWeight;
      Aux.WeightUnit = Item.FinalWeightUnit;
      Aux.IMMEX = Item.IMMEX;
      Aux.Load = Item.Load;
      Aux.Grade = Item.Grade;
      Aux.SlitWidth = Item.SlitWidth;
      Aux.SlitWidthUnit = Item.SlitWidthUnit;
      Aux.Total = Item.TotalQuantity.valueOf();
      (Item.Invoice === "N/A" || Item.Invoice === "" ? "" : Aux.Invoice.push(Item.Invoice));
      (Item.PartNumber === "N/A" || Item.PartNumber === "" ? "" : Aux.PartNumber.push(Item.PartNumber));
      (Item.Equivalent === "N/A" || Item.Equivalent === "" ? "" : Aux.Equivalent.push(Item.Equivalent));
      (Item.SerialNumber === "N/A" || Item.SerialNumber === "" ? "" : Aux.SerialNumber.push(Item.SerialNumber));
      (Item.InitWeight === 0 ? "" : Aux.NetWeight = Number(Item.FinalWeight.toFixed(2)));
      (Item.Origin === "N/A" || Item.Origin === "" ? "" : Aux.Origin = Item.Origin);
      (Item.Destination === "N/A" || Item.Destination === "" ? "" : Aux.Destination = Item.Destination);
      (Item.Lot === "N/A" || Item.Lot === "" ? "" : Aux.Lot.push(Item.Lot));
      (Item.PackingList === "N/A" || Item.PackingList === "" ? "" : Aux.PackingList = Item.PackingList);
      (Item.Description === "N/A" || Item.Description === "" ? "" : Aux.Description.push(Item.Description));
      (Item.ManufatureDate === null ? "" : Aux.ManufactureDate.push(Item.ManufatureDate.split(/T/)[0]));
      (Item.ExpirationDate === null ? "" : Aux.ManufactureDate.push(Item.ExpirationDate.split(/T/)[0]));
      (Item.PurchaseOrder === "N/A" || Item.PurchaseOrder === "" ? "" : Aux.PurchaseOrder.push(Item.PurchaseOrder));

      this.Labels.push(Aux);
    }else{
      let exist = false;

      for(let i=0;i<this.Labels.length;i++){
        if(this.Labels[i].PalletFolio === Item.PalletFolio){
          exist = true;
          (this.Customer.ShortName === "HOVO" ? this.Labels[i].NetWeight += Number(Item.FinalWeight.toFixed(2)) : "");
          Aux.Total += Item.TotalQuantity.valueOf(); 
          (Item.Invoice === "N/A" || Item.Invoice === "" ? "" : this.Labels[i].Invoice.push(Item.Invoice));
          (Item.PartNumber === "N/A" || Item.PartNumber === "" ? "" : this.Labels[i].PartNumber.push(Item.PartNumber));
          (Item.Equivalent === "N/A" || Item.Equivalent === "" ? "" : this.Labels[i].Equivalent.push(Item.Equivalent));
          (Item.SerialNumber === "N/A" || Item.SerialNumber === "" ? "" : this.Labels[i].SerialNumber.push(Item.SerialNumber));
          (Item.Lot === "N/A" || Item.Lot === "" ? "" : this.Labels[i].Lot.push(Item.Lot));
          (Item.Description === "N/A" || Item.Description === "" ? "" : this.Labels[i].Description.push(Item.Description));
          (Item.ManufatureDate === null ? "" : this.Labels[i].ManufactureDate.push(Item.ManufatureDate.split(/T/)[0]));
          (Item.ExpirationDate === null ? "" : this.Labels[i].ManufactureDate.push(Item.ExpirationDate.split(/T/)[0]));
          (Item.PurchaseOrder === "N/A" || Item.PurchaseOrder === "" ? "" : this.Labels[i].PurchaseOrder.push(Item.PurchaseOrder));
          break;
        }
      }

      if(!exist){
        Aux.InboundDate = String(this.NewOverageInboundForm.value.InboundDate);
        Aux.PalletFolio = Item.PalletFolio;
        Aux.Container = Item.Container;
        Aux.PalletNumber = Item.UserPalletNumber;
        Aux.Tare = Item.TareWeight;
        Aux.WeightUnit = Item.FinalWeightUnit;
        Aux.IMMEX = Item.IMMEX;
        Aux.Load = Item.Load;
        Aux.Grade = Item.Grade;
        Aux.SlitWidth = Item.SlitWidth;
        Aux.SlitWidthUnit = Item.SlitWidthUnit;
        Aux.Total = Item.TotalQuantity.valueOf();
        (Item.Invoice === "N/A" || Item.Invoice === "" ? "" : Aux.Invoice.push(Item.Invoice));
        (Item.PartNumber === "N/A" || Item.PartNumber === "" ? "" : Aux.PartNumber.push(Item.PartNumber));
        (Item.SerialNumber === "N/A" || Item.SerialNumber === "" ? "" : Aux.SerialNumber.push(Item.SerialNumber));
        (Item.InitWeight === 0 ? "" : Aux.NetWeight = Number(Item.FinalWeight.toFixed(2)));
        (Item.Origin === "N/A" || Item.Origin === "" ? "" : Aux.Origin = Item.Origin);
        (Item.Destination === "N/A" || Item.Destination === "" ? "" : Aux.Destination = Item.Destination);
        (Item.Lot === "N/A" || Item.Lot === "" ? "" : Aux.Lot.push(Item.Lot));
        (Item.PackingList === "N/A" || Item.PackingList === "" ? "" : Aux.PackingList = Item.PackingList);
        (Item.Description === "N/A" || Item.Description === "" ? "" : Aux.Description.push(Item.Description));
        (Item.ManufatureDate === null ? "" : Aux.ManufactureDate.push(Item.ManufatureDate.split(/T/)[0]));
        (Item.ExpirationDate === null ? "" : Aux.ManufactureDate.push(Item.ExpirationDate.split(/T/)[0]));
        (Item.PurchaseOrder === "N/A" || Item.PurchaseOrder === "" ? "" : Aux.PurchaseOrder.push(Item.PurchaseOrder));

        this.Labels.push(Aux);
      }
    }

    Aux={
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

    this.InventoryFilter.unshift({
      ItemCode: Item.ItemCode,
      SKU: Item.SKU,
      EAN: (Item.EAN === "" ? "N/A" : Item.EAN),
      RAN: (Item.RAN === "" ? "N/A" : Item.RAN),
      PartNumber: Item.PartNumber,
      Equivalent: Item.Equivalent,
      Description: Item.Description,
      SNP: Item.SNP,
      Invoice: Item.Invoice,
      Lot: Item.Lot,
      PackingList: Item.PackingList,
      SerialNumber: Item.SerialNumber,
      Origin: Item.Origin,
      Destination: Item.Destination,
      InitWeight: Item.InitWeight,
      InitWeightUnit: Item.InitWeightUnit,
      FinalWeight: Item.FinalWeight,
      FinalWeightUnit: Item.FinalWeightUnit,
      ExpirationDate: (Item.ExpirationDate === "N/A" || Item.ExpirationDate === "" || Item.ExpirationDate === null) ? null : Item.ExpirationDate,
      ManufatureDate: (Item.ManufatureDate === "N/A" || Item.ManufatureDate === "" || Item.ManufatureDate === null) ? null : Item.ManufatureDate,
      PurchaseOrder: Item.PurchaseOrder,
      Warehouse: this.WarehouseName,
      Customer: this.Customer.ShortName,
      PalletFolio: Item.PalletFolio,
      Location:"Receipt",
      IMMEX: Item.IMMEX,
      JOB: Item.JOB,
      CDN: Item.CDN,
      Grade: Item.Grade,
      Load: Item.Load,
      SlitWidth: Item.SlitWidth,
      SlitWifthUnit: Item.SlitWidthUnit
    });

    console.log("Item: ",PalletInProcess[index]);
    PalletInProcess[index].Status = "OK";
    PalletInProcess[index].InboundDate = String(this.NewOverageInboundForm.value.InboundDate);
    PalletInProcess[index].Invoice = String(this.NewInboundItemInfoConfirmation.value.Invoice);
    PalletInProcess[index].CDN = String(this.NewInboundItemInfoConfirmation.value.CDN);
    this.InboundsToSave.unshift(PalletInProcess[index]);

    
    this.PalletLength = PalletInProcess.length;

    let AllRolls = PalletInProcess.some((element)=> element.Status !== "OK" );

    console.log("Inbounds To Save: ",this.InboundsToSave);

    // this.QuantityOfRegisters++;

    if(!AllRolls){
      // Swal.fire("Notificación","Se escanearon todos los rollos de la pallet","success");
      // for(let i=0;i<this.PalletLength;i++){
      //   PalletInProcess[i].Status = "OK";
      // }
      Swal.fire({
        title:"Notificación",
        text:"Se escanearon todos los rollos de la pallet",
        icon:"success",
        allowEscapeKey:false,
        allowOutsideClick:false,
        timer: 15000,
        timerProgressBar:true,
        showConfirmButton:false
      }).then((result)=>{
        if(result.dismiss === Swal.DismissReason.timer){
          this.OnSubmit();
        }
      });
    }
  }

  AddOverageItem(){
    this.OverageItemBand = true;
  }

  EndInboundButton(){
    if(this.VerifyIfAllItemsAreOK()){
      Swal.fire("Advertencia","Existen items que no se han marcado como recibidos","warning");
      return;
    }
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
    // console.log("Etiquetas: ",this.Labels);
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
      let AuxPurchaseOrder = this.Labels[i].PurchaseOrder.filter((item, index) => this.Labels[i].PurchaseOrder.indexOf(item) === index);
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

    this.PDFMakeServices.setSizeAndMarginsAndOrientationArray('LETTER',[20,20],'landscape',this.Customer.ShortName,this.Customer.LabelType.valueOf() === 7 ? 15 : this.Customer.LabelType.valueOf(),false)
    this.PDFMakeServices.clearLabel();
    this.Labels=[];
    console.log("Labels: ",this.Labels);
  }

  OnSubmit(){
    this.InventoryFilter.pop();
    this.InboundsService.CreateNewInbounds(this.InboundsToSave,this.InventoryFilter,this.Customer.Type,this.Token).subscribe({
      next:(resp)=>{
        if(this.EndInbBtn){
          if(this.Customer.Type === "VMI"){
            this.ReceiptPlansService.UpdateStageFromWMS(this.ReceiptPlanDetails[0].ASNName.valueOf(),2,this.Today,this.ASNVMIPartNumbers).subscribe({
              next:(resp)=>{},error:(err)=>{}
            });

            
          }
          
          Swal.fire("Notificación","Se guardo la entrada de manera satisfactoria","success");
          CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inbound Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.WarehouseName]],this.NewInbounds, this.NewInbounds[0].InboundFolio.valueOf()+"_"+this.NewInbounds[0].Container.valueOf());
          this.EndInbound();
          this.router.navigate(['Inbound/InboundList']);
        }else{
          Swal.fire({
            title:"Notificación",
            text:"Se guardo PARCIALMENTE la entrada de manera satisfactoria",
            icon:"success",
            allowEscapeKey:false,
            allowOutsideClick:false
          }).then((result)=>{
            if(result.isConfirmed){
              console.log("QuantityOfRegisters: ",this.QuantityOfRegisters);
              if(this.Customer.Type === "VMI"){
                for(let i=0;i<this.QuantityOfRegisters;i++){
                  this.NewInbounds[i].Status = "OK";
                }

                this.QuantityOfRegisters = 0;
              }
            }
          })

          // this.QuantityOfRegisters = 0;
          
        }
        if(this.Customer.Type === "Warehouse"){
          this.ReceiptPlansService.UpdateASN(this.InboundsToSave,this.Token).subscribe({
            next:(resp)=>{
              console.log("Se actualizo el registro de ASN");
            },error:(err)=>{
              Swal.fire("Error","Ocurrio un error al actualizar el registro de ASN","error");
            }
          });
        }
        this.InboundsToSave=[];
        this.InventoryFilter=[{}];
        this.NewInboundItemInfoConfirmation.controls["busqueda"].enable();
        this.NewInboundItemInfoConfirmation.patchValue({
          busqueda:""
        });
        this.busqueda = "";
      },error:(err)=>{
        if(err.status===422){
          Swal.fire("Error","Ocurrio un error al guardar en la base de datos","error");
        }else{
          Swal.fire('Error',"Algo impide que se almacene la entrada","error");
        }
      }
    })
  }

  UpdateSerachFilter(){
    if(this.NewInboundItemInfoConfirmation.value.busqueda !== ""){
      Swal.fire({
        title:"Confirmación",
        text:`¿El número de pallet (${this.NewInboundItemInfoConfirmation.value.busqueda}) es correcto?`,
        icon:"question",
        allowOutsideClick:false,
        allowEscapeKey:false,
        showDenyButton:true,
        denyButtonText:"No",
        denyButtonColor:"#DC3545",
        confirmButtonText:"Si",
        confirmButtonColor:"#198754"
      }).then((result)=>{
        if(result.isConfirmed){
          if(this.ValidateUserPalletNumber()){
            Swal.fire("Advertencia","Este pallet ya se confirmo de recibido","warning");
          }else{
            this.busqueda = this.NewInboundItemInfoConfirmation.value.busqueda;
            this.NewInboundItemInfoConfirmation.controls["busqueda"].disable();
            this.NewInboundItemInfoConfirmation.controls["busqueda"].updateValueAndValidity();
          }
        }else{
          Swal.fire("Notificación","Actualice el dato ingresado","warning");
        }
      })
    }else{
      this.busqueda ="";
    }
  }

  ValidateUserPalletNumber(){
    let PalletElements = this.NewInbounds.filter(element => element.UserPalletNumber === String(this.NewInboundItemInfoConfirmation.value.busqueda));
    let Count = 0, Result = false;
    PalletElements.forEach(item => {
      if(item.Status === "OK"){
        Count++;
      }
    });

    if(PalletElements.length === Count){
      Result = true;
    }

    return Result;
  }

  ValidateCDN(){
    if(this.NewInboundItemInfoConfirmation.valid){
      if(String(this.NewInboundItemInfoConfirmation.value.Load) !== this.NewInbounds[0].Load){
        Swal.fire({
          title:"Advertencia",
          text:"El número de Load registrado es distinto al número de Load que se ingreso, ¿Desea actualizar el registro?",
          icon:"question",
          showDenyButton:true,
          denyButtonText:"No",
          denyButtonColor:"#DC3545",
          confirmButtonText:"Si",
          confirmButtonColor:"#198754"
        }).then((result)=>{
          if(result.isConfirmed){
            this.NewInbounds.forEach(element =>{
              element.Load = String(this.NewInboundItemInfoConfirmation.value.Load);
            });
            this.NewInboundItemInfoConfirmation.controls["CDN"].enable();
            this.NewInboundItemInfoConfirmation.controls["CDN"].addValidators(Validators.required);
            this.NewInboundItemInfoConfirmation.controls["CDN"].updateValueAndValidity();

            this.ReceiptPlansService.ReportADiscrepancy(String(this.NewInboundItemInfoConfirmation.value.Container),this.Customer.ShortName,this.User,this.Token).subscribe({
              next:(resp)=>{
                console.log("Se envio la notificación de discrepancia");
                this.ReceiptPlansService.UpdateASNFromHOVO(this.ASNFolio,String(this.NewInboundItemInfoConfirmation.value.Container),String(this.NewInboundItemInfoConfirmation.value.Load),this.Token).subscribe({
                  next:(resp)=>{
                    Swal.fire("Notificación","Se actualizo el contenido del contenedor","warning");
                    this.NewInbounds=[];
                    this.ReceiptPlanDetails=[];
                    this.ASNFolio = resp.data;
                    this.GetASNDetails();
                  },error:(err)=>{

                  }
                })
              },error:(err)=>{
                console.log("No fue posible enviar la notificación de la discrepancia");
              }
            })
          }else{
            this.NewInboundItemInfoConfirmation.patchValue({
              Load:""
            });
          }
        })
        // Swal.fire("Advertencia","El número de Load registrado es distinto al número de Load que se ingreso, ¿Desea actualizar el registro?")
      }else{
        this.NewInboundItemInfoConfirmation.controls["CDN"].enable();
        this.NewInboundItemInfoConfirmation.controls["CDN"].addValidators(Validators.required);
        this.NewInboundItemInfoConfirmation.controls["CDN"].updateValueAndValidity();
      }

    }else{
      this.NewInboundItemInfoConfirmation.controls["CDN"].disable();
      this.NewInboundItemInfoConfirmation.controls["CDN"].clearValidators();
      this.NewInboundItemInfoConfirmation.controls["CDN"].updateValueAndValidity();

      this.NewInboundItemInfoConfirmation.controls["SerialNumber"].disable();
      this.NewInboundItemInfoConfirmation.controls["SerialNumber"].clearValidators();
      this.NewInboundItemInfoConfirmation.controls["SerialNumber"].updateValueAndValidity();

      this.NewInboundItemInfoConfirmation.controls["busqueda"].disable();
      this.NewInboundItemInfoConfirmation.controls["busqueda"].clearValidators();
      this.NewInboundItemInfoConfirmation.controls["busqueda"].updateValueAndValidity();
    }
  }

  ValidateSerial(){
    if(this.NewInboundItemInfoConfirmation.valid){
      this.NewInboundItemInfoConfirmation.controls["SerialNumber"].enable();
      this.NewInboundItemInfoConfirmation.controls["SerialNumber"].updateValueAndValidity();

      this.NewInboundItemInfoConfirmation.controls["busqueda"].enable();
      this.NewInboundItemInfoConfirmation.controls["busqueda"].updateValueAndValidity();
    }else{
      this.NewInboundItemInfoConfirmation.controls["SerialNumber"].disable();
      this.NewInboundItemInfoConfirmation.controls["SerialNumber"].clearValidators();
      this.NewInboundItemInfoConfirmation.controls["SerialNumber"].updateValueAndValidity();

      this.NewInboundItemInfoConfirmation.controls["busqueda"].disable();
      this.NewInboundItemInfoConfirmation.controls["busqueda"].clearValidators();
      this.NewInboundItemInfoConfirmation.controls["busqueda"].updateValueAndValidity();

      this.NewInboundItemInfoConfirmation.controls["CDN"].disable();
      this.NewInboundItemInfoConfirmation.controls["CDN"].clearValidators();
      this.NewInboundItemInfoConfirmation.controls["CDN"].updateValueAndValidity();
    }
  }

  AddPalletToVMIInbound(){
    let SNP = Number(this.NewOverageInboundForm.value.SNP);
    let BoxQuantity = this.NewOverageInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.BoxesQuantity);
    let PartsQuantity = this.NewOverageInboundForm.controls["PartsQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.PartsQuantity);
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
      Aux.InboundDate = String(this.NewOverageInboundForm.value.InboundDate);
      Aux.PalletFolio = String(this.NewVMIInboundForm.value.PalletFolio);
      Aux.Container = String(this.NewVMIInboundForm.value.Container);
      Aux.PalletNumber = String(this.PaletFolioNumber);
      Aux.Tare = this.Item.TareWeight;
      Aux.WeightUnit = this.Item.WeightUnit;
      Aux.IMMEX = this.Item.IMMEX;
      Aux.Load = "N/A";
      Aux.Grade = "N/A";
      Aux.SlitWidth = 0;
      Aux.SlitWidthUnit = "N/A";
      Aux.Total = (SNP*BoxQuantity)+PartsQuantity;
      (this.NewVMIInboundForm.value.Invoice === "" ? '' : Aux.Invoice.push(String(this.NewVMIInboundForm.value.Invoice)));
      (this.NewVMIInboundForm.value.PartNumber === "" ? '' : Aux.PartNumber.push(String(this.NewVMIInboundForm.value.PartNumber)));
      (this.Item.Equivalent === "" ? '' : Aux.Equivalent.push(this.Item.Equivalent));
      (this.Item.SerialNumber ? Aux.SerialNumber.push("") : '');
    }
  }

  ValidateContainerIsNotEmpty(){
    if(String(this.NewOverageInboundForm.value.Container) !== "" && this.NewOverageInboundForm.value.Container !== null && this.NewOverageInboundForm.value.Container !== undefined){
      this.NewOverageInboundForm.controls["SKU"].enable();
      this.NewOverageInboundForm.controls["EAN"].enable();
      this.NewOverageInboundForm.controls["RAN"].enable();
      this.NewOverageInboundForm.controls["PartNumber"].enable();
      this.NewOverageInboundForm.controls["PalletNumber"].enable();
      this.NewOverageInboundForm.controls["Status"].enable();
      this.NewOverageInboundForm.controls["InboundComment"].enable();

      this.NewOverageInboundForm.controls["SKU"].updateValueAndValidity();
      this.NewOverageInboundForm.controls["EAN"].updateValueAndValidity();
      this.NewOverageInboundForm.controls["RAN"].updateValueAndValidity();
      this.NewOverageInboundForm.controls["PartNumber"].updateValueAndValidity();
      this.NewOverageInboundForm.controls["PalletNumber"].updateValueAndValidity();
      this.NewOverageInboundForm.controls["Status"].updateValueAndValidity();
      this.NewOverageInboundForm.controls["InboundComment"].updateValueAndValidity();
    }
  }

  AddContent(){
    let SNP = Number(this.NewOverageInboundForm.value.SNP);
    let BoxQuantity = this.NewOverageInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.BoxesQuantity);
    let PartsQuantity = this.NewOverageInboundForm.controls["PartsQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.PartsQuantity);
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
      Aux.InboundDate = String(this.NewOverageInboundForm.value.InboundDate);
      Aux.PalletFolio = String(this.NewOverageInboundForm.value.PalletFolio);
      Aux.Container = String(this.NewOverageInboundForm.value.Container);
      Aux.PalletNumber = String(this.NewOverageInboundForm.value.PalletNumber);
      Aux.Tare = Number(this.NewOverageInboundForm.value.TareWeight);
      Aux.WeightUnit = String(this.NewOverageInboundForm.value.FinalWeightUnit);
      Aux.IMMEX = Boolean(this.Item.IMMEX);
      Aux.Load = String(this.NewOverageInboundForm.value.Load);
      Aux.Grade = String(this.NewOverageInboundForm.value.Grade);
      Aux.SlitWidth = Number(this.Item.SlitWidth);
      Aux.SlitWidthUnit = String(this.Item.SlitWidthUnit);
      Aux.Total = (SNP*BoxQuantity)+PartsQuantity;
      (this.NewOverageInboundForm.controls["Invoice"].disabled ? '' : Aux.Invoice.push(String(this.NewOverageInboundForm.value.Invoice)));
      (this.NewOverageInboundForm.controls["PartNumber"].disabled ? '' : Aux.PartNumber.push(String(this.NewOverageInboundForm.value.PartNumber)));
      (this.NewOverageInboundForm.controls["Equivalent"].disabled ? '' : Aux.Equivalent.push(String(this.NewOverageInboundForm.value.Equivalent)));
      (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? '' : Aux.SerialNumber.push(String(this.NewOverageInboundForm.value.SerialNumber)));
      (this.NewOverageInboundForm.controls["InitWeight"].disabled ? '' : Aux.NetWeight = Number(this.NewOverageInboundForm.value.FinalWeight));
      (this.NewOverageInboundForm.controls["Origin"].disabled ? '' : Aux.Origin = String(this.NewOverageInboundForm.value.Origin));
      (this.NewOverageInboundForm.controls["Destination"].disabled ? '' : Aux.Destination = String(this.NewOverageInboundForm.value.Destination));
      (this.NewOverageInboundForm.controls["Lot"].disabled ? '' : Aux.Lot.push(String(this.NewOverageInboundForm.value.Lot)));
      (this.NewOverageInboundForm.controls["PackingList"].disabled ? '' : Aux.PackingList = String(this.NewOverageInboundForm.value.PackingList));
      (this.NewOverageInboundForm.controls["Description"].disabled ? '' : Aux.Description.push(String(this.NewOverageInboundForm.value.Description)));
      (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? '' : Aux.ManufactureDate.push(String(this.NewOverageInboundForm.value.ManufatureDate)));
      (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? '' : Aux.ExpirationDate.push(String(this.NewOverageInboundForm.value.ExpirationDate)));
      (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? '' : Aux.PurchaseOrder.push(String(this.NewOverageInboundForm.value.PurchaseOrder)));
    
      this.Labels.push(Aux);
    }else{
      let exist=false;
      for(let i=0;i<this.Labels.length;i++){
        if(this.Labels[i].PalletFolio === String(this.NewOverageInboundForm.value.PalletFolio)){
          exist = true;
          this.Labels[i].Total += (SNP*BoxQuantity)+PartsQuantity;
          (this.NewOverageInboundForm.controls["Invoice"].disabled ? '' : this.Labels[i].Invoice.push(String(this.NewOverageInboundForm.value.Invoice)));
          (this.NewOverageInboundForm.controls["PartNumber"].disabled ? '' : this.Labels[i].PartNumber.push(String(this.NewOverageInboundForm.value.PartNumber)));
          (this.NewOverageInboundForm.controls["Equivalent"].disabled ? '' : this.Labels[i].Equivalent.push(String(this.NewOverageInboundForm.value.Equivalent)));
          (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? '' : this.Labels[i].SerialNumber.push(String(this.NewOverageInboundForm.value.SerialNumber)));
          (this.NewOverageInboundForm.controls["Lot"].disabled ? '' : this.Labels[i].Lot.push(String(this.NewOverageInboundForm.value.Lot)));
          (this.NewOverageInboundForm.controls["Description"].disabled ? '' : this.Labels[i].Description.push(String(this.NewOverageInboundForm.value.Description)));
          (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? '' : this.Labels[i].ManufactureDate.push(String(this.NewOverageInboundForm.value.ManufatureDate)));
          (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? '' : this.Labels[i].ExpirationDate.push(String(this.NewOverageInboundForm.value.ExpirationDate)));
          (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? '' : this.Labels[i].PurchaseOrder.push(String(this.NewOverageInboundForm.value.PurchaseOrder)));
          break;
        }
      }

      if(!exist){
        Aux.InboundDate = String(this.NewOverageInboundForm.value.InboundDate);
        Aux.PalletFolio = String(this.NewOverageInboundForm.value.PalletFolio);
        Aux.Container = String(this.NewOverageInboundForm.value.Container);
        Aux.PalletNumber = String(this.NewOverageInboundForm.value.PalletNumber);
        Aux.Tare = Number(this.NewOverageInboundForm.value.TareWeight);
        Aux.WeightUnit = String(this.NewOverageInboundForm.value.FinalWeightUnit);
        Aux.IMMEX = Boolean(this.Item.IMMEX);
        Aux.Load = String(this.NewOverageInboundForm.value.Load);
        Aux.Grade = String(this.NewOverageInboundForm.value.Grade);
        Aux.SlitWidth = Number(this.Item.SlitWidth);
        Aux.SlitWidthUnit = String(this.Item.SlitWidthUnit);
        Aux.Total = (SNP*BoxQuantity)+PartsQuantity;
        (this.NewOverageInboundForm.controls["Invoice"].disabled ? '' : Aux.Invoice.push(String(this.NewOverageInboundForm.value.Invoice)));
        (this.NewOverageInboundForm.controls["PartNumber"].disabled ? '' : Aux.PartNumber.push(String(this.NewOverageInboundForm.value.PartNumber)));
        (this.NewOverageInboundForm.controls["Equivalent"].disabled ? '' : Aux.Equivalent.push(String(this.NewOverageInboundForm.value.Equivalent)));
        (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? '' : Aux.SerialNumber.push(String(this.NewOverageInboundForm.value.SerialNumber)));
        (this.NewOverageInboundForm.controls["InitWeight"].disabled ? '' : Aux.NetWeight = Number(this.NewOverageInboundForm.value.FinalWeight));
        (this.NewOverageInboundForm.controls["Origin"].disabled ? '' : Aux.Origin = String(this.NewOverageInboundForm.value.Origin));
        (this.NewOverageInboundForm.controls["Destination"].disabled ? '' : Aux.Destination = String(this.NewOverageInboundForm.value.Destination));
        (this.NewOverageInboundForm.controls["Lot"].disabled ? '' : Aux.Lot.push(String(this.NewOverageInboundForm.value.Lot)));
        (this.NewOverageInboundForm.controls["PackingList"].disabled ? '' : Aux.PackingList = String(this.NewOverageInboundForm.value.PackingList));
        (this.NewOverageInboundForm.controls["Description"].disabled ? '' : Aux.Description.push(String(this.NewOverageInboundForm.value.Description)));
        (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? '' : Aux.ManufactureDate.push(String(this.NewOverageInboundForm.value.ManufatureDate)));
        (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? '' : Aux.ExpirationDate.push(String(this.NewOverageInboundForm.value.ExpirationDate)));
        (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? '' : Aux.PurchaseOrder.push(String(this.NewOverageInboundForm.value.PurchaseOrder)));
        
        this.Labels.push(Aux);
      }
    }

    let Amount = Number(this.NewOverageInboundForm.value.TotalQuantity);
    let Count = 0;

    if(this.Customer.Type === "VMI"){
      for(let i=0;i<(this.NewOverageInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.BoxesQuantity));i++){
        Count++;
        this.QuantityOfRegisters++;
        this.NewInbounds.unshift({
          _id:"",
          InboundDate: String(this.NewOverageInboundForm.value.InboundDate),
          InboundFolio: String(this.NewOverageInboundForm.value.InboundFolio),
          ASNFolio: this.ASNFolio,
          ShipmentPlanFolio:"N/A",
          Container: String(this.NewOverageInboundForm.value.Container),
          PalletFolio: String(this.NewOverageInboundForm.value.PalletFolio),
          ItemCode: Number(this.NewOverageInboundForm.value.Code),
          SKU: (this.NewOverageInboundForm.controls["SKU"].disabled ? 0 : Number(this.NewOverageInboundForm.value.SKU)),
          EAN: (this.NewOverageInboundForm.controls["EAN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.EAN)),
          RAN: (this.NewOverageInboundForm.controls["RAN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.RAN)),
          PartNumber: (this.NewOverageInboundForm.controls["PartNumber"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PartNumber)),
          Equivalent: (this.NewOverageInboundForm.controls["PartNumber"].disabled ? "N/A" : (this.Item.Equivalent === "null" ? "N/A" : this.Item.Equivalent)),
          UnitOfMeasurement: this.Item.UnitOfMeasurement,
          Description: (this.NewOverageInboundForm.controls["Description"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Description)),
          SNP: Number(this.NewOverageInboundForm.value.SNP),
          PalletNumber: this.PaletFolioNumber,
          UserPalletNumber: String(this.NewOverageInboundForm.value.PalletNumber),
          Invoice: (this.NewOverageInboundForm.controls["Invoice"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Invoice)),
          Lot: (this.NewOverageInboundForm.controls["Lot"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Lot)),
          PackingList: (this.NewOverageInboundForm.controls["PackingList"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PackingList)),
          SerialNumber: (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.SerialNumber)),
          Origin: (this.NewOverageInboundForm.controls["Origin"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Origin)),
          Destination: (this.NewOverageInboundForm.controls["Destination"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Destination)),
          InitWeight: (this.NewOverageInboundForm.controls["InitWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.InitWeight)),
          InitWeightUnit: (this.NewOverageInboundForm.controls["InitWeightUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.InitWeightUnit)),
          FinalWeight: (this.NewOverageInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.FinalWeight)),
          FinalWeightUnit: (this.NewOverageInboundForm.controls["FinalWeightUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.FinalWeightUnit)),
          TareWeight: (this.NewOverageInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.TareWeight)),
          ExpirationDate: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.ExpirationDate)),
          ManufatureDate: (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.ManufatureDate)),
          ExpirationDateAlert: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? 0 : this.Item.ExpirationDateAlert),
          ItemBlockingByExpiration: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? 0 : this.Item.ItemBlockingByExpiration),
          PurchaseOrder: (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PurchaseOrder)),
          Status: "New",
          BoxesQuantity: 1,
          PartsQuantity: 0,
          TotalQuantity: Number(this.NewOverageInboundForm.value.SNP),
          InboundComment: String(this.NewOverageInboundForm.value.InboundComment),
          ItemComment: String(this.NewOverageInboundForm.value.ItemComment),
          Warehouse:this.WarehouseName,
          Customer: this.Customer.ShortName,
          UserEmployee_ID: this.User.Employee_ID,
          RegistrationDateAndTime: moment().subtract({hours:6}).format ("YYYY-MM-DDTHH:mm:ss.SSS"),
          IMMEX:this.Item.IMMEX,
          IMMEXValidity: (this.NewOverageInboundForm.controls["IMMEXValidity"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.IMMEXValidity)),
          JOB:(this.NewOverageInboundForm.controls["JOB"].disabled ? 'N/A' : String(this.NewOverageInboundForm.value.JOB)),
          CDN: (this.NewOverageInboundForm.controls["CDN"].disabled ?'N/A': String(this.NewOverageInboundForm.value.CDN)),
          Grade:(this.NewOverageInboundForm.controls["Grade"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Grade)),
          Load:(this.NewOverageInboundForm.controls["Load"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Load)),
          SlitWidth: (this.NewOverageInboundForm.controls["SlitWidth"].disabled ? 0 : Number(this.NewOverageInboundForm.value.SlitWidth)),
          SlitWidthUnit: (this.NewOverageInboundForm.controls["SlitWidthUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.SlitWidthUnit)),
          Type:1
        });
      }

      if(this.NewOverageInboundForm.controls["PartsQuantity"].enabled && Number(this.NewOverageInboundForm.value.PartsQuantity)>0){
        Count++;
        this.QuantityOfRegisters++;
        this.NewInbounds.unshift({
          _id:"",
          InboundDate: String(this.NewOverageInboundForm.value.InboundDate),
          InboundFolio: String(this.NewOverageInboundForm.value.InboundFolio),
          ASNFolio: this.ASNFolio,
          ShipmentPlanFolio:"N/A",
          Container: String(this.NewOverageInboundForm.value.Container),
          PalletFolio: String(this.NewOverageInboundForm.value.PalletFolio),
          ItemCode: Number(this.NewOverageInboundForm.value.Code),
          SKU: (this.NewOverageInboundForm.controls["SKU"].disabled ? 0 : Number(this.NewOverageInboundForm.value.SKU)),
          EAN: (this.NewOverageInboundForm.controls["EAN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.EAN)),
          RAN: (this.NewOverageInboundForm.controls["RAN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.RAN)),
          PartNumber: (this.NewOverageInboundForm.controls["PartNumber"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PartNumber)),
          Equivalent: (this.NewOverageInboundForm.controls["PartNumber"].disabled ? "N/A" : (this.Item.Equivalent === "null" ? "N/A" : this.Item.Equivalent)),
          UnitOfMeasurement: this.Item.UnitOfMeasurement,
          Description: (this.NewOverageInboundForm.controls["Description"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Description)),
          SNP: Number(this.NewOverageInboundForm.value.SNP),
          PalletNumber: this.PaletFolioNumber,
          UserPalletNumber: String(this.NewOverageInboundForm.value.PalletNumber),
          Invoice: (this.NewOverageInboundForm.controls["Invoice"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Invoice)),
          Lot: (this.NewOverageInboundForm.controls["Lot"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Lot)),
          PackingList: (this.NewOverageInboundForm.controls["PackingList"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PackingList)),
          SerialNumber: (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.SerialNumber)),
          Origin: (this.NewOverageInboundForm.controls["Origin"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Origin)),
          Destination: (this.NewOverageInboundForm.controls["Destination"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Destination)),
          InitWeight: (this.NewOverageInboundForm.controls["InitWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.InitWeight)),
          InitWeightUnit: (this.NewOverageInboundForm.controls["InitWeightUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.InitWeightUnit)),
          FinalWeight: (this.NewOverageInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.FinalWeight)),
          FinalWeightUnit: (this.NewOverageInboundForm.controls["FinalWeightUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.FinalWeightUnit)),
          TareWeight: (this.NewOverageInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.TareWeight)),
          ExpirationDate: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.ExpirationDate)),
          ManufatureDate: (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.ManufatureDate)),
          ExpirationDateAlert: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? 0 : this.Item.ExpirationDateAlert),
          ItemBlockingByExpiration: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? 0 : this.Item.ItemBlockingByExpiration),
          PurchaseOrder: (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PurchaseOrder)),
          Status: "New",
          BoxesQuantity: 0,
          PartsQuantity: Number(this.NewOverageInboundForm.value.PartsQuantity),
          TotalQuantity: Number(this.NewOverageInboundForm.value.PartsQuantity),
          InboundComment: String(this.NewOverageInboundForm.value.InboundComment),
          ItemComment: String(this.NewOverageInboundForm.value.ItemComment),
          Warehouse:this.WarehouseName,
          Customer: this.Customer.ShortName,
          UserEmployee_ID: this.User.Employee_ID,
          RegistrationDateAndTime: moment().subtract({hours:6}).format ("YYYY-MM-DDTHH:mm:ss.SSS"),
          IMMEX:this.Item.IMMEX,
          IMMEXValidity: (this.NewOverageInboundForm.controls["IMMEXValidity"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.IMMEXValidity)),
          JOB:(this.NewOverageInboundForm.controls["JOB"].disabled ? 'N/A' : String(this.NewOverageInboundForm.value.JOB)),
          CDN: (this.NewOverageInboundForm.controls["CDN"].disabled ?'N/A': String(this.NewOverageInboundForm.value.CDN)),
          Grade:(this.NewOverageInboundForm.controls["Grade"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Grade)),
          Load:(this.NewOverageInboundForm.controls["Load"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Load)),
          SlitWidth: (this.NewOverageInboundForm.controls["SlitWidth"].disabled ? 0 : Number(this.NewOverageInboundForm.value.SlitWidth)),
          SlitWidthUnit: (this.NewOverageInboundForm.controls["SlitWidthUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.SlitWidthUnit)),
          Type:1
        });
      }

      
    }else{
      Count++;
      this.QuantityOfRegisters++;
      this.NewInbounds.unshift({
        _id:"",
        InboundDate: String(this.NewOverageInboundForm.value.InboundDate),
        InboundFolio: String(this.NewOverageInboundForm.value.InboundFolio),
        ASNFolio: this.ASNFolio,
        ShipmentPlanFolio:"N/A",
        Container: String(this.NewOverageInboundForm.value.Container),
        PalletFolio: String(this.NewOverageInboundForm.value.PalletFolio),
        ItemCode: Number(this.NewOverageInboundForm.value.Code),
        SKU: (this.NewOverageInboundForm.controls["SKU"].disabled ? 0 : Number(this.NewOverageInboundForm.value.SKU)),
        EAN: (this.NewOverageInboundForm.controls["EAN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.EAN)),
        RAN: (this.NewOverageInboundForm.controls["RAN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.RAN)),
        PartNumber: (this.NewOverageInboundForm.controls["PartNumber"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PartNumber)),
        Equivalent: (this.NewOverageInboundForm.controls["PartNumber"].disabled ? "N/A" : (this.Item.Equivalent === "null" ? "N/A" : this.Item.Equivalent)),
        UnitOfMeasurement: this.Item.UnitOfMeasurement,
        Description: (this.NewOverageInboundForm.controls["Description"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Description)),
        SNP: Number(this.NewOverageInboundForm.value.SNP),
        PalletNumber: this.PaletFolioNumber,
        UserPalletNumber: String(this.NewOverageInboundForm.value.PalletNumber),
        Invoice: (this.NewOverageInboundForm.controls["Invoice"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Invoice)),
        Lot: (this.NewOverageInboundForm.controls["Lot"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Lot)),
        PackingList: (this.NewOverageInboundForm.controls["PackingList"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PackingList)),
        SerialNumber: (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.SerialNumber)),
        Origin: (this.NewOverageInboundForm.controls["Origin"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Origin)),
        Destination: (this.NewOverageInboundForm.controls["Destination"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Destination)),
        InitWeight: (this.NewOverageInboundForm.controls["InitWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.InitWeight)),
        InitWeightUnit: (this.NewOverageInboundForm.controls["InitWeightUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.InitWeightUnit)),
        FinalWeight: (this.NewOverageInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.FinalWeight)),
        FinalWeightUnit: (this.NewOverageInboundForm.controls["FinalWeightUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.FinalWeightUnit)),
        TareWeight: (this.NewOverageInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.TareWeight)),
        ExpirationDate: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.ExpirationDate)),
        ManufatureDate: (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.ManufatureDate)),
        ExpirationDateAlert: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? 0 : this.Item.ExpirationDateAlert),
        ItemBlockingByExpiration: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? 0 : this.Item.ItemBlockingByExpiration),
        PurchaseOrder: (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PurchaseOrder)),
        Status: "New",
        BoxesQuantity: (this.NewOverageInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.BoxesQuantity)),
        PartsQuantity: (this.NewOverageInboundForm.controls["PartsQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.PartsQuantity)),
        TotalQuantity: (this.Item.UnitOfMeasurement === "RAN" || this.Item.UnitOfMeasurement === "Pallet") ? 1 : ((Number(this.NewOverageInboundForm.value.SNP)*(this.NewOverageInboundForm.controls["BoxesQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.BoxesQuantity))) + (this.NewOverageInboundForm.controls["PartsQuantity"].disabled ? 0 : Number(this.NewOverageInboundForm.value.PartsQuantity))),
        InboundComment: String(this.NewOverageInboundForm.value.InboundComment),
        ItemComment: String(this.NewOverageInboundForm.value.ItemComment),
        Warehouse:this.WarehouseName,
        Customer: this.Customer.ShortName,
        UserEmployee_ID: this.User.Employee_ID,
        RegistrationDateAndTime: moment().subtract({hours:6}).format ("YYYY-MM-DDTHH:mm:ss.SSS"),
        IMMEX:this.Item.IMMEX,
        IMMEXValidity: (this.NewOverageInboundForm.controls["IMMEXValidity"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.IMMEXValidity)),
        JOB:(this.NewOverageInboundForm.controls["JOB"].disabled ? 'N/A' : String(this.NewOverageInboundForm.value.JOB)),
        CDN: (this.NewOverageInboundForm.controls["CDN"].disabled ?'N/A': String(this.NewOverageInboundForm.value.CDN)),
        Grade:(this.NewOverageInboundForm.controls["Grade"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Grade)),
        Load:(this.NewOverageInboundForm.controls["Load"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Load)),
        SlitWidth: (this.NewOverageInboundForm.controls["SlitWidth"].disabled ? 0 : Number(this.NewOverageInboundForm.value.SlitWidth)),
        SlitWidthUnit: (this.NewOverageInboundForm.controls["SlitWidthUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.SlitWidthUnit)),
        Type:1
      });
    }
    

    if(this.Customer.Type === "VMI"){
      let index = this.VMIRemainigPieces.findIndex((element)=>element.PartNumber === String(this.NewOverageInboundForm.value.PartNumber));
      this.VMIRemainigPieces[index].Quantity -= Amount;
      this.RemainingPieces -= Amount;

      let indexAux = this.ASNVMIPartNumbers.findIndex(element => element.partNumber === this.NewInbounds[0].PartNumber);

      if(indexAux !== -1){
        this.ASNVMIPartNumbers[indexAux].recieveQuantity += Amount;
      }else{
        this.ASNVMIPartNumbers.push({partNumber:this.NewInbounds[0].PartNumber.valueOf(),recieveQuantity:Amount});
      }
      console.log("Amount Receipt By PartNumber: ",this.ASNVMIPartNumbers);
      this.ReceiptPlansService.UpdateASNFromVMI(this.ASNFolio,this.NewInbounds[0].TotalQuantity,this.NewInbounds[0].PartNumber,this.Token).subscribe({
        next:(resp)=>{
          console.log("Se actualizo el registro de ASN");
        },error:(err)=>{
          Swal.fire("Error","Ocurrio un error al intentar actualizar el ASN","error");
        }
      });

      // this.AddNewPallet();
    }

    for(let i=0;i<Count;i++){
      this.InboundsToSave.unshift(this.NewInbounds[i]);
    }

    Count = 0;
    
        
    this.InventoryFilter.unshift({
      ItemCode:Number(this.NewOverageInboundForm.value.Code),
      SKU: (this.NewOverageInboundForm.controls["SKU"].disabled ? 0 : Number(this.NewOverageInboundForm.value.SKU)),
      EAN: (this.NewOverageInboundForm.controls["EAN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.EAN)),
      RAN: (this.NewOverageInboundForm.controls["RAN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.RAN)),
      PartNumber: (this.NewOverageInboundForm.controls["PartNumber"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PartNumber)),
      Equivalent: (this.NewOverageInboundForm.controls["PartNumber"].disabled ? "N/A" : (this.Item.Equivalent === "null" ? "N/A" : this.Item.Equivalent)),
      Description: (this.NewOverageInboundForm.controls["Description"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Description)),
      SNP: Number(this.NewOverageInboundForm.value.SNP),
      Invoice: (this.NewOverageInboundForm.controls["Invoice"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Invoice)),
      Lot: (this.NewOverageInboundForm.controls["Lot"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Lot)),
      PackingList: (this.NewOverageInboundForm.controls["PackingList"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PackingList)),
      SerialNumber: (this.NewOverageInboundForm.controls["SerialNumber"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.SerialNumber)),
      Origin: (this.NewOverageInboundForm.controls["Origin"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Origin)),
      Destination: (this.NewOverageInboundForm.controls["Destination"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Destination)),
      InitWeight: (this.NewOverageInboundForm.controls["InitWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.InitWeight)),
      InitWeightUnit: (this.NewOverageInboundForm.controls["InitWeightUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.InitWeightUnit)),
      FinalWeight: (this.NewOverageInboundForm.controls["FinalWeight"].disabled ? 0 : Number(this.NewOverageInboundForm.value.FinalWeight)),
      FinalWeightUnit: (this.NewOverageInboundForm.controls["FinalWeightUnit"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.FinalWeightUnit)),
      ExpirationDate: (this.NewOverageInboundForm.controls["ExpirationDate"].disabled ? null : String(this.NewOverageInboundForm.value.ExpirationDate)),
      ManufatureDate: (this.NewOverageInboundForm.controls["ManufatureDate"].disabled ? null : String(this.NewOverageInboundForm.value.ManufatureDate)),
      PurchaseOrder: (this.NewOverageInboundForm.controls["PurchaseOrder"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.PurchaseOrder)),
      Warehouse:this.WarehouseName,
      Customer: this.Customer.ShortName,
      PalletFolio: String(this.NewOverageInboundForm.value.PalletFolio),
      Location:"Receipt",
      IMMEX: this.Item.IMMEX,
      JOB: (this.NewOverageInboundForm.controls["JOB"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.JOB)),
      CDN: (this.NewOverageInboundForm.controls["CDN"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.CDN)),
      Grade: (this.NewOverageInboundForm.controls["Grade"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Grade)),
      Load: (this.NewOverageInboundForm.controls["Load"].disabled ? "N/A" : String(this.NewOverageInboundForm.value.Load))
    });

    let AuxInboundFolio = sessionStorage.getItem('ASNInboundFolio');
    let InboundFolio = AuxInboundFolio ? AuxInboundFolio : "";

    // this.QuantityOfRegisters++;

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
    let AuxFormDate = String(this.NewOverageInboundForm.value.InboundDate);
    let AuxInvoice = (this.NewOverageInboundForm.controls["Invoice"].enabled ? this.NewOverageInboundForm.value.Invoice : "");
    let AuxLot = (this.NewOverageInboundForm.controls["Lot"].enabled ? this.NewOverageInboundForm.value.Lot : "");
    let AuxPackingList = (this.NewOverageInboundForm.controls["PackingList"].enabled ? this.NewOverageInboundForm.value.PackingList : "")
    let AuxPO = (this.NewOverageInboundForm.controls["PurchaseOrder"].enabled ? this.NewOverageInboundForm.value.PurchaseOrder : "");
    let AuxCDN = (this.NewOverageInboundForm.controls["CDN"].enabled ? this.NewOverageInboundForm.value.CDN : "");
    let InboundComment = String(this.NewOverageInboundForm.value.InboundComment);
    this.NewOverageInboundForm.patchValue({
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

    if(this.QuantityOfRegisters >= 10){
      this.OnSubmit();
    }
  }

  AddNewPallet(){
    let AuxInboundFolio = sessionStorage.getItem("ASNInboundFolio");
    let InboundFolio = AuxInboundFolio ? AuxInboundFolio : "";

    
    
    let Valid = this.NewInbounds.find(element => element.PalletNumber === this.PaletNumber);

    if(Valid === undefined){
      Swal.fire("Advertencia","Se esta saltando un número consecutivo de pallet","warning");
      return;
    }

    this.PaletFolioNumber++;
    this.PaletNumber++;

    this.NewOverageInboundForm.patchValue({
      PalletFolio: InboundFolio + '-' +this.PaletFolioNumber,
      PalletNumber: String(this.PaletNumber)
    });

    console.log(this.Labels);
  }

  VerifyIfAllItemsAreOK(){
    let result;
    if(this.Customer.Type === "VMI"){
      result = this.RemainingPieces > 0;
    }else{
      result = this.NewInbounds.some((element) => element.Status !== "OK");
    }
    return result;
  }
}
