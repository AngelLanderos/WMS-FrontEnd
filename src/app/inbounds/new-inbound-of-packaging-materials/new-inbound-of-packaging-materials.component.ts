import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import moment from 'moment';
import { Customer } from '../../customer/Interfaces/customer';
import { CustomerService } from '../../customer/Services/customer.service';
import { User } from '../../shared/Interfaces/user';
import Swal from 'sweetalert2';
import { CatalogItems, PackingMaterial } from '../../catalog/Interfaces/catalog';
import { CatalogService } from '../../catalog/Services/catalog.service';
import { PackagingMaterialsInbound } from '../Interfaces/inbound';
import { InboundService } from '../Services/inbound.service';

@Component({
  selector: 'app-new-inbound-of-packaging-materials',
  standalone: false,
  templateUrl: './new-inbound-of-packaging-materials.component.html',
  styleUrl: './new-inbound-of-packaging-materials.component.css',
})
export class NewInboundOfPackagingMaterialsComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private CatalogsService = inject(CatalogService);
  private InboundsService = inject(InboundService);

  private router = inject(Router);

  busqueda:any;
  pages:number=1
  itemsPerPage:number=20;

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

  NewInboundPackingMaterialForm = new FormGroup({
    InboundDate: new FormControl(moment().format('YYYY-MM-DD')),
    InboundFolio: new FormControl(''),
    Description: new FormControl("",Validators.required),
    MaterialType: new FormControl(""),
    ReceiptDocument: new FormControl("Invoice"),
    Invoice: new FormControl({value:"",disabled:false},Validators.required),
    Referral: new FormControl({value:"",disabled:true}),
    PurchaseOrder: new FormControl("",Validators.required),
    itemsPerPage: new FormControl(20),
    Quantity: new FormControl(0,[Validators.required,Validators.min(1)])
  });

  Items:PackingMaterial[]=[];
  OneItem:PackingMaterial={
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

  NewPackingMaterialInbounds:PackagingMaterialsInbound[]=[];

  ngOnInit(): void {
    this.NewInboundPackingMaterialForm.patchValue({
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

    this.GetOneCustomer();
  }

  GoBack(){
    sessionStorage.removeItem("InboundFolio");
    this.router.navigate(['Inbound/InboundList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        if(this.Customer.ShortName === "MOLITEC"){
          sessionStorage.setItem('InboundFolio',"IPM"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4))
          this.NewInboundPackingMaterialForm.patchValue({
            InboundFolio: "IPM"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4),
            // PalletFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.Name.slice(0,4) + "-" + this.PaletFolioNumber
          });
        }else{
          sessionStorage.setItem('InboundFolio',"IPM"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
          this.NewInboundPackingMaterialForm.patchValue({
            InboundFolio: "IPM"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3),
            // PalletFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.Name.slice(0,3) + "-" + this.PaletFolioNumber
          });
        }
        // this.InitialFormValue = this.NewInboundForm.value;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetCatalogByCustomer(){
    this.CatalogsService.GetPackingMaterialsCatalogByCustomer(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        this.Items = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener el Catálogo","error");
      }
    });
  }

  SelecteOneItem(Item:PackingMaterial){
    this.OneItem = Item;

    this.NewInboundPackingMaterialForm.patchValue({
      Description:this.OneItem.Description.valueOf(),
      MaterialType: this.OneItem.MaterialType.valueOf()
    });
  }

  TypeOfReceiptDocument(){
    if(String(this.NewInboundPackingMaterialForm.value.ReceiptDocument) === "Invoice"){
      this.NewInboundPackingMaterialForm.controls["Referral"].disable();
      this.NewInboundPackingMaterialForm.controls["Referral"].clearValidators();
      this.NewInboundPackingMaterialForm.controls["Referral"].updateValueAndValidity();

      this.NewInboundPackingMaterialForm.controls["Invoice"].enable();
      this.NewInboundPackingMaterialForm.controls["Invoice"].addValidators(Validators.required);
      this.NewInboundPackingMaterialForm.controls["Invoice"].updateValueAndValidity();
    }else{
      this.NewInboundPackingMaterialForm.controls["Invoice"].disable();
      this.NewInboundPackingMaterialForm.controls["Invoice"].clearValidators()
      this.NewInboundPackingMaterialForm.controls["Invoice"].updateValueAndValidity();

      this.NewInboundPackingMaterialForm.controls["Referral"].enable();
      this.NewInboundPackingMaterialForm.controls["Referral"].addValidators(Validators.required);
      this.NewInboundPackingMaterialForm.controls["Referral"].updateValueAndValidity();
    }
  }

  AddToInbound(){
    this.NewPackingMaterialInbounds.unshift({
      InboundFolio: String(this.NewInboundPackingMaterialForm.value.InboundFolio),
      InboundDate: String(this.NewInboundPackingMaterialForm.value.InboundDate),
      ItemCode: this.OneItem.Code,
      Description: String(this.NewInboundPackingMaterialForm.value.Description),
      MaterialType: String(this.NewInboundPackingMaterialForm.value.MaterialType),
      ReceiptDocument: String(this.NewInboundPackingMaterialForm.value.ReceiptDocument),
      Invoice: (this.NewInboundPackingMaterialForm.controls["Invoice"].enabled ?  String(this.NewInboundPackingMaterialForm.value.Invoice)  : "N/A"),
      Referral:(this.NewInboundPackingMaterialForm.controls["Referral"].enabled ?  String(this.NewInboundPackingMaterialForm.value.Referral) : "N/A"),
      PurchaseOrder: String(this.NewInboundPackingMaterialForm.value.PurchaseOrder),
      TotalQuantity: Number(this.NewInboundPackingMaterialForm.value.Quantity),
      UserEmployee_ID: this.User.Employee_ID,
      Warehouse: this.WarehouseName,
      Customer: this.Customer.ShortName,
      Status: (this.NewInboundPackingMaterialForm.controls["Invoice"].enabled ? "Active" : "Pending") ,
      Type:2
    });

    console.log("New Packing Material Inbounds: ",this.NewPackingMaterialInbounds);

    let AuxInboundFolio = sessionStorage.getItem('InboundFolio');
    let InboundFolio = AuxInboundFolio ? AuxInboundFolio : "";

    this.OneItem = {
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

    let AuxFormDate = String(this.NewInboundPackingMaterialForm.value.InboundDate);

    this.NewInboundPackingMaterialForm.patchValue({
      InboundFolio:InboundFolio,
      InboundDate:AuxFormDate,
      Description:"",
      MaterialType:"",
      ReceiptDocument:"Invoice",
      Invoice:"",
      Referral:"",
      Quantity:0
    });

    this.TypeOfReceiptDocument();
  }

  FormatStringDate(Date:string){
    return moment(Date).format("DD/MM/YYYY");
  } 
  
  ChangeItemsPerPage(){
    this.itemsPerPage = Number(this.NewInboundPackingMaterialForm.value.itemsPerPage);
  }

  EndInboundButton(){
    Swal.fire({
      title:"Advertencia",
      text:"¿Decea terminar el registro de recibo?",
      icon: "question",
      showCancelButton:true,
      cancelButtonText: "No",
      cancelButtonColor: "#DC3545",
      confirmButtonText:"Si"
    }).then((result)=>{
      if(result.isConfirmed){
        this.EndInbound();
      }
    })
    // console.log("New Inbounds: ",this.NewPackingMaterialInbounds);
  }

  EndInbound(){
    this.InboundsService.CreateNewPackingMaterialsInbounds(this.NewPackingMaterialInbounds,this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          Swal.fire("Notificación","Se creo el registro de entrada de manera satisfactoria","success");
          this.NewPackingMaterialInbounds = [];
        }else{
          Swal.fire("Error","Ocurrio un error al crear el registro de recibo","error");
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide la creación del recibo","error");
      }
    })
  }

}
