import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { WarehouseService } from '../../warehouse/Services/warehouse.service';
import { CustomerService } from '../../customer/Services/customer.service';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { Customer } from '../../customer/Interfaces/customer';
import Swal from 'sweetalert2';
import { Catalog, CatalogItems, EmptyEquipment, Locations, Materials, PackingMaterial } from '../Interfaces/catalog.js';
import { CatalogService } from '../Services/catalog.service.js';
import { DownloadService } from '../../shared/Services/download.service.js';
import { User } from '../../shared/Interfaces/user.js';
import { Router } from '@angular/router';
import { FileService } from '../../shared/Services/file.service.js';
@Component({
  selector: 'app-new-catalog',
  standalone: false,
  templateUrl: './new-catalog.component.html',
  styleUrl: './new-catalog.component.css'
})
export class NewCatalogComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private CatalogsService = inject(CatalogService);
  private FilesService = inject(FileService);

  private router = inject(Router);

  NewCatalogForm = new FormGroup({
    SKU: new FormControl({value:0, disabled:true}),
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
    WeightUnit: new FormControl({value:'', disabled:true}),
    TareWeight: new FormControl({value:0, disabled:true}),
    IMMEX: new FormControl(false),
    Weight: new FormControl(false),
    Lot: new FormControl(false),
    Invoice: new FormControl(false),
    PurchaseOrder:new FormControl(false),
    PackingList:new FormControl(false),
    SerialNumber:new FormControl(false),
    Origin:new FormControl(false),
    Destination:new FormControl(false),
    RAN:new FormControl(false),
    Repack:new FormControl(false),
    JOB: new FormControl(false),
    CDN: new FormControl(false),
    Status: new FormControl('Active'),
    Customer: new FormControl(''),
    Code: new FormControl(0,Validators.required),
    LotRE: new FormControl({value:'', disabled:true}),
    InvoiceRE: new FormControl({value:'', disabled:true}),
    PurchaseOrderRE:new FormControl({value:'', disabled:true}),
    PackingListRE:new FormControl({value:'', disabled:true}),
    SerialNumberRE:new FormControl({value:'', disabled:true}),
    RANRE:new FormControl({value:'', disabled:true}),
    LotREBand: new FormControl(false),
    InvoiceREBand: new FormControl(false),
    PurchaseOrderREBand: new FormControl(false),
    PackingListREBand: new FormControl(false),
    SerialNumberREBand: new FormControl(false),
    RANREBand: new FormControl(false),
    Category: new FormControl("",Validators.required),
    Classification: new FormControl(""),
    SlitWidth: new FormControl(0),
    SlitWidthUnit:new FormControl("")
  });

  NewPackaingMaterialForm = new FormGroup({
    Description: new FormControl('',Validators.required),
    MaterialType: new FormControl('',Validators.required),
    UnitCost: new FormControl(0,[Validators.required]),
    Currency: new FormControl('',Validators.required),
    DeliveryTime: new FormControl(0,[Validators.required, Validators.min(1)]),
    Code: new FormControl(0,Validators.required)
  });

  NewEmptyEquipmentForm = new FormGroup({
    Description: new FormControl('', Validators.required),
    Name: new FormControl('',Validators.required),
    EquipmentType: new FormControl('', Validators.required),
    Classification: new FormControl('', Validators.required),
    Code: new FormControl(0, Validators.required)
  });

  NewLocationsForm = new FormGroup({
    Name: new FormControl('',Validators.required),
    Type: new FormControl('',Validators.required),
    Max: new FormControl({value:0, disabled:true}),
    Min: new FormControl({value:0, disabled:true}),
    Zone: new FormControl('',Validators.required),
    Category: new FormControl("")
  })

  ItemPackagingMaterialForm = new FormGroup({
    ID: new FormControl(0),
    Description: new FormControl('',Validators.required),
    RequiredAmount: new FormControl(0,Validators.required)
  });

  ItemEmptyEquipmentForm  = new FormGroup({
    ID: new FormControl(0),
    Description: new FormControl('',Validators.required),
    RequiredAmount: new FormControl(0,Validators.required)
  });

  PackagingMaterial:Materials[]=[];
  EmptyEquipment:Materials[]=[];

  DeployPackingMaterial:PackingMaterial[]=[];
  DeployEmptyEquipment:EmptyEquipment[]=[];

  Token:String='';

  NewItems:CatalogItems[]=[];
  NewPackingMaterials:PackingMaterial[]=[];
  NewEmptyEquipment:EmptyEquipment[]=[];
  NewLocations:Locations[]=[];

  MyFile:File = new File([""],'file');

  SelectedItem:CatalogItems={
    SKU: 0,
    EAN: "",
    Description: "",
    PartNumber: "",
    Equivalent: "",
    UnitOfMeasurement: '',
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
    PackagingMaterials: [{
      ID: 0,
      Description: '',
      RequiredAmount: 0
    }],
    EmptyEquipment: [{
      ID: 0,
      Description: '',
      RequiredAmount: 0
    }],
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

  TareSelecte:Boolean=false;
  SKUSelecte:Boolean=false;
  EANSelecte:Boolean=false;
  DescriptionSelecte:Boolean=false;
  PartNumberSelecte:Boolean=false;
  EquivalentSelecte:Boolean=false;
  MinSelecte:Boolean=false;
  MaxSelecte:Boolean=false;

  RegExpSelect:Boolean[]=[false,false,false,false,false,false];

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

  MaterialsOrProductsSectionBand:Boolean=false;
  PackingMaterialSectionBand:Boolean=false;
  EmptyEquipmentSectionBand:Boolean=false;
  LocationsSectionBand:Boolean=false;

  User:User={
    Employee_ID:0,
    Password: "",
    Name: "",
    LastName: "",
    SecondLastName: "",
    Position: "",
    Role:0,
    Boss: "",
    Type: "",
    InUse: false,
    Status: "",
    Mail: "",
    Department: "",
    Area: "",
    SelectedWarehouse:""
  }

  ngOnInit(): void {
    let AuxCustomerID = sessionStorage.getItem('Customer');
    this.CustomerID = AuxCustomerID ? AuxCustomerID : "";

    let AuxToken = sessionStorage.getItem('JWT');
    this.Token = AuxToken ? AuxToken : "";

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    this.GetOneCustomer()

    this.NewCatalogForm.patchValue({
      Customer: this.Customer.ShortName.valueOf()
    });
  }

  GoBack(){
    this.router.navigate(['Catalog/CatalogList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }

  AddItemToList(){
    if(this.NewCatalogForm.controls["Description"].disabled && this.NewCatalogForm.controls["PartNumber"].disabled){
      Swal.fire("Advertencia","No es posible añadir elementos sin definir una descripción o número de parte","warning");
      return;
    }

    this.NewItems.unshift({
      SKU: (this.NewCatalogForm.controls['SKU'].disabled ? 0 : Number(this.NewCatalogForm.value.SKU)),
      EAN: (this.NewCatalogForm.controls['EAN'].disabled ? "" : String(this.NewCatalogForm.value.EAN)),
      Description: (this.NewCatalogForm.controls['Description'].disabled ? "" :String(this.NewCatalogForm.value.Description)),
      PartNumber: (this.NewCatalogForm.controls['PartNumber'].disabled ? "" : String(this.NewCatalogForm.value.PartNumber)),
      Equivalent: (this.NewCatalogForm.controls['Equivalent'].disabled ? "" : String(this.NewCatalogForm.value.Equivalent)),
      UnitOfMeasurement: String(this.NewCatalogForm.value.UnitOfMeasurement),
      SNP: Number(this.NewCatalogForm.value.SNP),
      ExpirationDateAlert: (this.NewCatalogForm.controls['ExpirationDate'].disabled ? 0 : Number(this.NewCatalogForm.value.ExpirationDateAlert)),
      ItemBlockingByExpiration: (this.NewCatalogForm.controls['ExpirationDate'].disabled ? 0 : Number(this.NewCatalogForm.value.ItemBlockingByExpiration)),
      WeightUnit: (this.NewCatalogForm.controls['Weight'].disabled ? "" : String(this.NewCatalogForm.value.WeightUnit)),
      TareWeight: (this.NewCatalogForm.controls["TareWeight"].disabled ? 0 : Number(this.NewCatalogForm.value.TareWeight)),
      ExpirationDate: Boolean(this.NewCatalogForm.value.ExpirationDate),
      ManufactureDate: Boolean(this.NewCatalogForm.value.ManufactureDate),
      IMMEX: Boolean(this.NewCatalogForm.value.IMMEX),
      Weight: Boolean(this.NewCatalogForm.value.Weight),
      Lot: Boolean(this.NewCatalogForm.value.Lot),
      Invoice: Boolean(this.NewCatalogForm.value.Invoice),
      PurchaseOrder: Boolean(this.NewCatalogForm.value.PurchaseOrder),
      PackingList: Boolean(this.NewCatalogForm.value.PackingList),
      SerialNumber: Boolean(this.NewCatalogForm.value.SerialNumber),
      Origin: Boolean(this.NewCatalogForm.value.Origin),
      Destination: Boolean(this.NewCatalogForm.value.Destination),
      RAN: Boolean(this.NewCatalogForm.value.RAN),
      Repack: Boolean(this.NewCatalogForm.value.Repack),
      JOB: Boolean(this.NewCatalogForm.value.JOB),
      CDN:Boolean(this.NewCatalogForm.value.CDN),
      Status: "ACTIVE",
      Customer: this.Customer.ShortName,
      Code:Number(this.NewCatalogForm.value.Code),
      PackagingMaterials:this.PackagingMaterial,
      EmptyEquipment:this.EmptyEquipment,
      Type:1,
      LotRE: (this.RegExpSelect[0] ? String(this.NewCatalogForm.value.LotRE) : "NA"),
      InvoiceRE: (this.RegExpSelect[1] ? String(this.NewCatalogForm.value.InvoiceRE) : "NA"),
      PurchaseOrderRE: (this.RegExpSelect[2] ? String(this.NewCatalogForm.value.PurchaseOrderRE) : "NA"),
      PackingListRE: (this.RegExpSelect[3] ? String(this.NewCatalogForm.value.PackingListRE) : "NA"),
      SerialNumberRE: (this.RegExpSelect[4] ? String(this.NewCatalogForm.value.SerialNumberRE) : "NA"),
      RANRE: (this.RegExpSelect[5] ? String(this.NewCatalogForm.value.RANRE) : "NA"),
      LotREBand: this.RegExpSelect[0],
      InvoiceREBand: this.RegExpSelect[1],
      PurchaseOrderREBand: this.RegExpSelect[2],
      PackingListREBand: this.RegExpSelect[3],
      SerialNumberREBand: this.RegExpSelect[4],
      RANREBand: this.RegExpSelect[5],
      Category: String(this.NewCatalogForm.value.Category),
      Classification:"",
      SlitWidth:0,
      SlitWidthUnit:"",
      Grade:""
    });

    this.SKUSelecte ? (this.SelectSKU() , this.SKUSelecte = false) : "";
    this.EANSelecte ? (this.SelectEAN() , this.EANSelecte = false) : "";
    this.DescriptionSelecte ? (this.SelectDescription() , this.DescriptionSelecte = false) : "";
    this.PartNumberSelecte ? (this.SelectPartNumber() , this.PartNumberSelecte = false) : "";
    this.EquivalentSelecte ? (this.SelectEquivalent() , this.EquivalentSelecte = false) : "";

    this.CatalogsService.GetUniqueCode(this.Token).subscribe({
      next:(resp)=>{
        if(resp.status===200){
          this.NewCatalogForm.reset({
            Code:resp.data.valueOf(),
            SKU:0,
            EAN:"",
            SNP: 0,
            UnitOfMeasurement:"",
            Category:"",
            ExpirationDate:false,
            ManufactureDate:false,
            IMMEX:false,
            Weight:false,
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
            ExpirationDateAlert:0,
            ItemBlockingByExpiration:0
          });
          this.SelectExpirationDate();
          this.SelectWeight();
        }
      }
    })

    this.PackagingMaterial=[];
    this.EmptyEquipment=[];
  }

  AddPackingMaterialToList(){
    this.NewPackingMaterials.unshift({
      Description: String(this.NewPackaingMaterialForm.value.Description),
      MaterialType: String(this.NewPackaingMaterialForm.value.MaterialType),
      UnitCost: Number(this.NewPackaingMaterialForm.value.UnitCost),
      Currency: String(this.NewPackaingMaterialForm.value.Currency),
      DeliveryTime: Number(this.NewPackaingMaterialForm.value.DeliveryTime),
      Customer: this.Customer.ShortName,
      Type:2,
      Code: Number(this.NewPackaingMaterialForm.value.Code),
      Status:"ACTIVE"
    });

    this.CatalogsService.GetUniqueCode(this.Token).subscribe({
      next:(resp)=>{
        if(resp.status===200){
          this.NewPackaingMaterialForm.reset({
            Code:resp.data.valueOf(),
            MaterialType:"",
            UnitCost:0,
            Currency:"",
            DeliveryTime:0
          });
        }else if(resp.status===204){
          Swal.fire("Advertencia",resp.message.valueOf(),"error");
        }
      },error:(err)=>{
        console.log(err);
        Swal.fire("Error","Algo salio mal","error");
      }
    });
  }

  AddPackingToList(){
    this.PackagingMaterial.unshift({
      Description: String(this.ItemPackagingMaterialForm.value.Description),
      RequiredAmount: Number(this.ItemPackagingMaterialForm.value.RequiredAmount),
      ID: Number(this.ItemPackagingMaterialForm.value.ID)
    });

    this.ItemPackagingMaterialForm.reset();
  }

  AddEmptyEquipmetnToList(){
    this.NewEmptyEquipment.unshift({
      Description: String(this.NewEmptyEquipmentForm.value.Description).toUpperCase(),
      Name: String(this.NewEmptyEquipmentForm.value.Name).toUpperCase(),
      EquipmentType: String(this.NewEmptyEquipmentForm.value.EquipmentType),
      Classification: String(this.NewEmptyEquipmentForm.value.Classification),
      Code: Number(this.NewEmptyEquipmentForm.value.Code),
      Customer:this.Customer.ShortName.toUpperCase(),
      Type:3,
      Status:"ACTIVE"
    });

    this.CatalogsService.GetUniqueCode(this.Token).subscribe({
      next:(resp)=>{
        if(resp.status===200){
          this.NewEmptyEquipmentForm.reset({
            Code:resp.data.valueOf(),
            EquipmentType:"",
            Classification:""
          });
        }else if(resp.status===204){
          Swal.fire("Advertencia",resp.message.valueOf(),"error");
        }
      },error:(err)=>{
        console.log(err);
        Swal.fire("Error","Algo salio mal","error");
      }
    });
  }

  AddEmptyToList(){
    this.EmptyEquipment.unshift({
      Description: String(this.ItemEmptyEquipmentForm.value.Description),
      RequiredAmount: Number(this.ItemEmptyEquipmentForm.value.RequiredAmount),
      ID: Number(this.ItemEmptyEquipmentForm.value.ID)
    });

    this.ItemEmptyEquipmentForm.reset();
  }

  AddLocationsToList(){
    this.NewLocations.unshift({
      Name: String(this.NewLocationsForm.value.Name),
      Type: String(this.NewLocationsForm.value.Type),
      Max: (this.MaxSelecte ? Number(this.NewLocationsForm.value.Max) : 0),
      Min: (this.MinSelecte ? Number(this.NewLocationsForm.value.Min) : 0),
      MaxBand: this.MaxSelecte,
      MinBand: this.MinSelecte,
      Customer:this.Customer.ShortName,
      Warehouse:this.Warehouse,
      Zone: String(this.NewLocationsForm.value.Zone),
      Category: String(this.NewLocationsForm.value.Category)
    });

    this.NewLocationsForm.reset();
  }

  SelectRAN(){
    if(this.NewCatalogForm.value.RAN){
      this.NewCatalogForm.patchValue({
        UnitOfMeasurement:"RAN"
      });
    }else{
      this.NewCatalogForm.patchValue({
        UnitOfMeasurement:""
      });
    }
  }

  SelectMax(){
    this.MaxSelecte ? this.MaxSelecte = false : this.MaxSelecte = true;
    this.AddValidatorsToMax();
  }

  SelectMin(){
    this.MinSelecte ? this.MinSelecte = false : this.MinSelecte = true;
    this.AddValidatorsToMin();
  }

  SelectExpirationDate(){
    if(this.NewCatalogForm.value.ExpirationDate){
      this.NewCatalogForm.controls["ExpirationDateAlert"].enable()
      this.NewCatalogForm.controls["ExpirationDateAlert"].addValidators([Validators.required,Validators.min(7)]);

      this.NewCatalogForm.controls["ItemBlockingByExpiration"].enable()
      this.NewCatalogForm.controls["ItemBlockingByExpiration"].addValidators(Validators.required);
    }else{
      this.NewCatalogForm.controls["ExpirationDateAlert"].disable();
      this.NewCatalogForm.controls["ExpirationDateAlert"].clearValidators();

      this.NewCatalogForm.controls["ItemBlockingByExpiration"].disable();
      this.NewCatalogForm.controls["ItemBlockingByExpiration"].clearValidators();

      this.NewCatalogForm.patchValue({
        ExpirationDateAlert:0,
        ItemBlockingByExpiration:0
      });
    }

    this.NewCatalogForm.controls["ExpirationDateAlert"].updateValueAndValidity();
    this.NewCatalogForm.controls["ItemBlockingByExpiration"].updateValueAndValidity();
  }

  SelectWeight(){
    if(this.NewCatalogForm.value.Weight){
      this.NewCatalogForm.controls['WeightUnit'].enable();
      this.NewCatalogForm.controls['WeightUnit'].addValidators([Validators.required]);
    }else{
      this.NewCatalogForm.controls['WeightUnit'].disable();
      this.NewCatalogForm.controls['WeightUnit'].clearValidators();
      this.NewCatalogForm.patchValue({
        WeightUnit:"",
        TareWeight:0
      });
    }

    this.NewCatalogForm.controls['WeightUnit'].updateValueAndValidity();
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

  SelectCatalogType(op:number){
    switch(op){
      case 1:
        this.MaterialsOrProductsSectionBand = true;
        this.PackingMaterialSectionBand = false;
        this.EmptyEquipmentSectionBand = false;
        this.LocationsSectionBand = false;
        this.CatalogsService.GetUniqueCode(this.Token).subscribe({
          next:(resp)=>{
            if(resp.status===200){
              this.NewCatalogForm.patchValue({
                Code: resp.data.valueOf()
              });
            }else if(resp.status===204){
              Swal.fire("Advertencia",resp.message.valueOf(),"error");
            }
          },error:(err)=>{
            console.log(err);
            Swal.fire("Error","Algo salio mal","error");
          }
        });
        break;
      case 2:
        this.MaterialsOrProductsSectionBand = false;
        this.PackingMaterialSectionBand = true;
        this.EmptyEquipmentSectionBand = false;
        this.LocationsSectionBand = false;
        this.CatalogsService.GetUniqueCode(this.Token).subscribe({
          next:(resp)=>{
            if(resp.status===200){
              this.NewPackaingMaterialForm.patchValue({
                Code: resp.data.valueOf()
              });
            }else if(resp.status===204){
              Swal.fire("Advertencia",resp.message.valueOf(),"error");
            }
          },error:(err)=>{
            console.log(err);
            Swal.fire("Error","Algo salio mal","error");
          }
        });
        break;
      case 3:
        this.MaterialsOrProductsSectionBand = false;
        this.PackingMaterialSectionBand = false;
        this.EmptyEquipmentSectionBand = true;
        this.LocationsSectionBand = false;
        this.CatalogsService.GetUniqueCode(this.Token).subscribe({
          next:(resp)=>{
            if(resp.status===200){
              this.NewEmptyEquipmentForm.patchValue({
                Code: resp.data.valueOf()
              });
            }else if(resp.status===204){
              Swal.fire("Advertencia",resp.message.valueOf(),"error");
            }
          },error:(err)=>{
            console.log(err);
            Swal.fire("Error","Algo salio mal","error");
          }
        })
        break;
      case 4:
        this.MaterialsOrProductsSectionBand = false;
        this.PackingMaterialSectionBand = false;
        this.EmptyEquipmentSectionBand = false;
        this.LocationsSectionBand = true;
        break;
      default:
        this.MaterialsOrProductsSectionBand = false;
        this.PackingMaterialSectionBand = false;
        this.EmptyEquipmentSectionBand = false;
        break;
    }
  }

  SelectRegExp(op:number){
    switch(op){
      case 1:
        this.RegExpSelect[0] ? this.RegExpSelect[0] = false : this.RegExpSelect[0] = true;

        if(this.RegExpSelect[0]){
          this.NewCatalogForm.controls["LotRE"].enable();
        }else{
          this.NewCatalogForm.controls["LotRE"].disable();
        }

        this.NewCatalogForm.controls['LotRE'].updateValueAndValidity();
        break;
      case 2:
        this.RegExpSelect[1] ? this.RegExpSelect[1] = false : this.RegExpSelect[1] = true;

        if(this.RegExpSelect[1]){
          this.NewCatalogForm.controls["InvoiceRE"].enable();
        }else{
          this.NewCatalogForm.controls["InvoiceRE"].disable();
        }

        this.NewCatalogForm.controls['InvoiceRE'].updateValueAndValidity();
        break;
      case 3:
        this.RegExpSelect[2] ? this.RegExpSelect[2] = false : this.RegExpSelect[2] = true;

        if(this.RegExpSelect[2]){
          this.NewCatalogForm.controls["PurchaseOrderRE"].enable();
        }else{
          this.NewCatalogForm.controls["PurchaseOrderRE"].disable();
        }

        this.NewCatalogForm.controls['PurchaseOrderRE'].updateValueAndValidity();
        break;
      case 4:
        this.RegExpSelect[3] ? this.RegExpSelect[3] = false : this.RegExpSelect[3] = true;

        if(this.RegExpSelect[3]){
          this.NewCatalogForm.controls["PackingListRE"].enable();
        }else{
          this.NewCatalogForm.controls["PackingListRE"].disable();
        }

        this.NewCatalogForm.controls['PackingListRE'].updateValueAndValidity();
        break;
      case 5:
        this.RegExpSelect[4] ? this.RegExpSelect[4] = false : this.RegExpSelect[4] = true;

        if(this.RegExpSelect[4]){
          this.NewCatalogForm.controls["SerialNumberRE"].enable();
        }else{
          this.NewCatalogForm.controls["SerialNumberRE"].disable();
        }

        this.NewCatalogForm.controls['SerialNumberRE'].updateValueAndValidity();
        break;
      case 6:
        this.RegExpSelect[5] ? this.RegExpSelect[5] = false : this.RegExpSelect[5] = true;

        if(this.RegExpSelect[5]){
          this.NewCatalogForm.controls["RANRE"].enable();
        }else{
          this.NewCatalogForm.controls["RANRE"].disable();
        }

        this.NewCatalogForm.controls['RANRE'].updateValueAndValidity();
        break;
      default:
        this.RegExpSelect=[false,false,false,false,false,false];
        break;
    }
  }

  AddValidatorsToMax(){
    if(this.MaxSelecte){
      this.NewLocationsForm.controls["Max"].enable();
      this.NewLocationsForm.controls["Max"].addValidators([Validators.required,Validators.min(1)]);
    }else{
      this.NewLocationsForm.controls['Max'].disable();
      this.NewLocationsForm.controls['Max'].clearValidators();
    }

    this.NewLocationsForm.controls["Max"].updateValueAndValidity();
  }

  AddValidatorsToMin(){
    if(this.MinSelecte){
      this.NewLocationsForm.controls["Min"].enable();
      this.NewLocationsForm.controls["Min"].addValidators([Validators.required,Validators.min(1)]);
    }else{
      this.NewLocationsForm.controls['Min'].disable();
      this.NewLocationsForm.controls['Min'].clearValidators();
    }

    this.NewLocationsForm.controls["Min"].updateValueAndValidity();
  }

  AddValidatorToTareWeight(){
    console.log(this.TareSelecte);
    if(this.TareSelecte){
      this.NewCatalogForm.controls['TareWeight'].enable()
      this.NewCatalogForm.controls['TareWeight'].addValidators([Validators.required,Validators.min(1)]);
    }else{
      this.NewCatalogForm.controls['TareWeight'].disable();
      this.NewCatalogForm.controls['TareWeight'].clearValidators();
    }

    this.NewCatalogForm.controls['TareWeight'].updateValueAndValidity();
  }

  AddValidatorToSKU(){
    if(this.SKUSelecte){
      this.NewCatalogForm.controls['SKU'].enable();
      this.NewCatalogForm.controls['SKU'].addValidators(Validators.required);
    }else{
      this.NewCatalogForm.controls['SKU'].disable();
      this.NewCatalogForm.controls['SKU'].clearValidators();
    }

    this.NewCatalogForm.controls['SKU'].updateValueAndValidity();
  }

  AddValidatorToEAN(){
    if(this.EANSelecte){
      this.NewCatalogForm.controls['EAN'].enable();
      this.NewCatalogForm.controls['EAN'].addValidators(Validators.required);
    }else{
      this.NewCatalogForm.controls['EAN'].disable();
      this.NewCatalogForm.controls['EAN'].clearValidators();
    }

    this.NewCatalogForm.controls['EAN'].updateValueAndValidity();
  }

  AddValidatorToDescription(){
    if(this.DescriptionSelecte){
      this.NewCatalogForm.controls['Description'].enable();
      this.NewCatalogForm.controls['Description'].addValidators(Validators.required);
    }else{
      this.NewCatalogForm.controls['Description'].disable();
      this.NewCatalogForm.controls['Description'].clearValidators();
    }

    this.NewCatalogForm.controls['Description'].updateValueAndValidity();
  }

  AddValidatorToPartNumber(){
    if(this.PartNumberSelecte){
      this.NewCatalogForm.controls['PartNumber'].enable();
      this.NewCatalogForm.controls['PartNumber'].addValidators(Validators.required);
    }else{
      this.NewCatalogForm.controls['PartNumber'].disable();
      this.NewCatalogForm.controls['PartNumber'].clearValidators();
    }

    this.NewCatalogForm.controls['PartNumber'].updateValueAndValidity();
  }

  AddValidatorToEquivalent(){
    if(this.EquivalentSelecte){
      this.NewCatalogForm.controls['Equivalent'].enable();
      this.NewCatalogForm.controls['Equivalent'].addValidators(Validators.required);
    }else{
      this.NewCatalogForm.controls['Equivalent'].disable();
      this.NewCatalogForm.controls['Equivalent'].clearValidators();
    }

    this.NewCatalogForm.controls['Equivalent'].updateValueAndValidity();
  }

  SelectItemForDetail(Item:CatalogItems){
    this.SelectedItem = Item;
  }

  DeployPackingMaterialForItems(){
    this.CatalogsService.GetPackingMaterialsCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp===null){
          Swal.fire("Advertencia","Este cliente no cuenta con Materiales de Empaque registrados","warning");
        }else if(resp.status === 200){
          this.DeployPackingMaterial = resp.data;
        }
      },error:(err)=>{
        console.error(err);
        Swal.fire("Error","Ocurrio un error","error");
      }
    })
  }

  SelectPackingMaterial(){
    let Aux:Number | undefined = this.DeployPackingMaterial.find(element => this.ItemPackagingMaterialForm.value.Description === element.Description)?.Code;
    this.ItemPackagingMaterialForm.patchValue({
      ID:Number(Aux)
    });
  }

  DeployEmptyEquipmentForItem(){
    this.CatalogsService.GetEmptyEquipmentCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        if(resp.status===200){
          this.DeployEmptyEquipment = resp.data;
        }else{
          Swal.fire("Advertencia","Este cliente no cuenta con Equipo Vacio registrado","warning");
        }
      },error:(err)=>{
        Swal.fire("Error","Ocurrio un error","error");
      }
    })
  }

  SelectEmptyEquipment(){
    let Aux:Number | undefined = this.DeployEmptyEquipment.find(element => this.ItemEmptyEquipmentForm.value.Description === element.Description)?.Code;
    this.ItemEmptyEquipmentForm.patchValue({
      ID:Number(Aux)
    });
  }

  OnSubmitCatalogPackingMaterials(){
    this.CatalogsService.CreateNewCatalogPackingMaterials(this.NewPackingMaterials,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se registro del Catálogo de Materiales de Empaque de manera exitosa","success");
      },error:(err)=>{
        console.error(err);
        Swal.fire('Error',"Algo impide la creadión del Catálogo","error");
      }
    });

    this.NewPackaingMaterialForm.reset();
    this.NewPackingMaterials=[];
  }

  OnSubmitEmptyEquipments(){
    this.CatalogsService.CreateNewEmptyEquipments(this.NewEmptyEquipment,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se registro el Catálogo de Equipo Vacio de manera exitosa","success");
      },error:(err)=>{
        console.error(err);
        Swal.fire('Error',"Algo impide la creadión del Catálogo","error");
      }
    });

    this.NewEmptyEquipmentForm.reset();
    this.NewEmptyEquipment=[];
  }

  OnSubmitMaterialsOrProducts(){
    this.CatalogsService.CreateNewItems(this.NewItems,this.Warehouse,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se registro el Catálogo de Materiales o Productos de manera exitosa","success");
      },error:(err)=>{
        console.error(err);
        Swal.fire('Error',"Algo impide la creadión del Catálogo","error");
      }
    });

    this.NewCatalogForm.reset();
    this.NewItems = [];
  }

  OnSubmitLocations(){
    this.CatalogsService.CreateNewLocations(this.NewLocations,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se registro la Ubicación de manera exitosa","success");
      },error:(err)=>{
        console.error(err);
        Swal.fire('Error',"Algo impide la creadión de la Ubicación","error");
      }
    });

    this.NewLocationsForm.reset();
    this.NewLocations = [];
  }

  OnChange(event:any){
    this.MyFile = event.target.files[0];
  }

  UploadFile(Type:string){
    console.log(Type);

    switch(Type){
      case "1":
        this.FilesService.UploadFile(this.MyFile, this.Token).subscribe({
          next:(resp)=>{
            Swal.fire("Notificación","Se cargo correctamente el archivo","success");
            this.FilesService.CreateNewMaterialOrProductItemsUsingAFile(this.MyFile,this.Token).subscribe({
              next:(resp)=>{
                
              }
            });
          },error:(err)=>{
            Swal.fire("Error","Algo impide la carga del archivo","error");
          }
        });
        break;
      case "2":
        break;
      case "3":
        break;
      case "4":
        this.FilesService.UploadFile(this.MyFile,this.Token).subscribe({
          next:(resp)=>{
            Swal.fire("Notificación","Se cargo correctamente el archivo","success");
            this.FilesService.CreateNewLocationsItemsUsingAFile(this.MyFile,this.Token).subscribe({
              next:(resp)=>{

              },error:(err)=>{

              }
            })
          },error:(err)=>{
            Swal.fire("Error","Algo impide la carga del archivo","error");
          }
        })
        break;
      default:
        break;
    }
    
  }

  SetSNPBasedOnUOM(){
    if(this.NewCatalogForm.value.UnitOfMeasurement === "Pallet"){
      this.NewCatalogForm.patchValue({
        SNP:1
      })
    }
  }

  RemoveMaterialOrProductItem(Item:CatalogItems){
    this.NewItems = this.NewItems.filter(element => element !== Item);
  }

  RemovePackingMaterialItem(Item:PackingMaterial){
    this.NewPackingMaterials = this.NewPackingMaterials.filter(element => element !== Item);
  }

  RemoveEmptyEquipmentItem(Item:EmptyEquipment){
    this.NewEmptyEquipment = this.NewEmptyEquipment.filter(element => element !== Item);
  }

  RemoveLocationItem(Item:Locations){
    this.NewLocations = this.NewLocations.filter(element => element !== Item);
  }

}
