import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer';
import { User } from '../../shared/Interfaces/user';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import moment from 'moment';
import { CustomerService } from '../../customer/Services/customer.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-new-inbound-of-empty-equipment',
  standalone: false,
  templateUrl: './new-inbound-of-empty-equipment.component.html',
  styleUrl: './new-inbound-of-empty-equipment.component.css',
})
export class NewInboundOfEmptyEquipmentComponent implements OnInit{

  private CustomersService = inject(CustomerService);

  private router = inject(Router);

  busqueda:any;
  pages:number=1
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

  NewInboundEmptyEquipmentForm = new FormGroup({
    InboundDate: new FormControl(moment().format('YYYY-MM-DD')),
    InboundFolio: new FormControl(''),
    // Container: new FormControl('',Validators.required),
    // SKU: new FormControl(0),
    // EAN: new FormControl(''),
    // RAN: new FormControl(''),
    // PartNumber: new FormControl(''),
    // Description: new FormControl({value:'', disabled:true}),
    // PalletFolio: new FormControl(''),
    // PalletNumber: new FormControl(String(this.PaletNumber)),
    // SNP: new FormControl(0),
    // Invoice: new FormControl({value:'', disabled:true}),
    // Lot: new FormControl({value:'', disabled:true}),
    // PackingList: new FormControl({value:'', disabled:true}),
    // SerialNumber: new FormControl({value:'', disabled:true}),
    // Origin: new FormControl({value:'', disabled:true}),
    // Destination: new FormControl({value:'', disabled:true}),
    // InitWeightUnit: new FormControl({value:'kg', disabled:true}),
    // InitWeight: new FormControl({value:0, disabled:true}),
    // FinalWeightUnit: new FormControl({value:'kg', disabled:true}),
    // FinalWeight: new FormControl({value:0, disabled:true}),
    // TareWeight: new FormControl({value:0, disabled:true}),
    // ExpirationDate: new FormControl({value:'', disabled:true}),
    // ManufatureDate: new FormControl({value:'', disabled:true}),
    // PurchaseOrder: new FormControl({value:'', disabled:true}),
    // QuantityUnit: new FormControl(''),
    // PartsQuantity: new FormControl({value:0, disabled:true}),
    // BoxesQuantity: new FormControl({value:0, disabled:true}),
    // CustomerReference: new FormControl(''),
    // Code: new FormControl(0),
    // Status: new FormControl('',Validators.required),
    // JOB: new FormControl({value:'', disabled:true}),
    // CDN: new FormControl({value:'', disabled:true})
  });

  ngOnInit(): void {
    this.NewInboundEmptyEquipmentForm.patchValue({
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
          sessionStorage.setItem('InboundFolio',"I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4))
          this.NewInboundEmptyEquipmentForm.patchValue({
            InboundFolio: "IEE"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4),
            // PalletFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.Name.slice(0,4) + "-" + this.PaletFolioNumber
          });
        }else{
          sessionStorage.setItem('InboundFolio',"I"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
          this.NewInboundEmptyEquipmentForm.patchValue({
            InboundFolio: "IEE"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3),
            // PalletFolio: "I"+moment().format('YYMMDDhhmmss') + this.Customer.Name.slice(0,3) + "-" + this.PaletFolioNumber
          });
        }
        // this.InitialFormValue = this.NewInboundForm.value;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }
}
