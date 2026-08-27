import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer';
import { User } from '../../shared/Interfaces/user';
import { Router } from '@angular/router';
import { FileService } from '../../shared/Services/file.service';
import Swal from 'sweetalert2';
import { CustomerService } from '../../customer/Services/customer.service';
import moment from 'moment';

@Component({
  selector: 'app-new-receipt-plan',
  standalone: false,
  templateUrl: './new-receipt-plan.component.html',
  styleUrl: './new-receipt-plan.component.css',
})
export class NewReceiptPlanComponent implements OnInit{

  private router = inject(Router);
  private FilesService = inject(FileService);
  private CustomersService = inject(CustomerService);

  MyFile:File = new File([""],'file');  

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
    Employee_ID:0,
    Password:"",
    Name:"",
    LastName:"",
    SecondLastName:"",
    Position:"",
    Role:0,
    Boss:"",
    Type:"",
    InUse:false,
    Status:"",
    Mail:"",
    Department:"",
    Area:"",
    SelectedWarehouse:""
  }

  busqueda:any;
  pages:number=1;
  itemsPerPage:number=6;

  ASNFolio:String='';

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    this.GetOneCustomer();
  }

  GoBack(){
   this.router.navigate(['ReceiptPlan/ReceiptPlanList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        if(this.Customer.ShortName === "MOLITEC"){
          this.ASNFolio = "RP"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,4);
        }else{
          this.ASNFolio = "RP"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
        }
        // this.GetInboundsByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }  

  OnChange(event:any){
    this.MyFile = event.target.files[0];
  }
  
  UploadFile(ETA:String,Container:String){
    console.log("ETA: ",ETA,", Container: ",Container);
    this.FilesService.UploadASNFile(this.MyFile,this.ASNFolio,this.Warehouse,this.User.Employee_ID,ETA,Container,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se cargo correctamente el archivo","success");
        this.FilesService.CreateNewASNHOVO(this.MyFile,this.ASNFolio,this.Warehouse,this.User.Employee_ID,ETA,Container,this.Token).subscribe({
          next:(resp)=>{
            Swal.fire("Notificación","Se creo el ASN de manera satisfactoria","success");
            this.router.navigate(["ReceiptPlan/ReceiptPlanList"]);
          },error:(err)=>{
            Swal.fire("Error","Algo impide la creación del ASN","error");
          }
        });
        // this.FilesService.CreateASNFile(this.MyFile,this.ASNFolio,this.Warehouse,this.User.Employee_ID,this.Token).subscribe({
        //   next:(resp)=>{
        //     Swal.fire("Notificación","Se creo el ASN de manera satisfactoria","success");
        //     this.router.navigate(["ReceiptPlan/ReceiptPlanList"]);
        //   },error:(err)=>{
        //     Swal.fire("Error","Algo impide la creación del ASN","error");
        //   }
        // })
      },error:(err)=>{
        Swal.fire("Error","Algo impide la carga del archivo","error");
      }
    })
  }
}
