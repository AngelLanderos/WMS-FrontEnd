import { Component, inject, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer/Services/customer.service';
import Swal from 'sweetalert2';
import { ReceiptPlanService } from '../Services/receipt-plan.service';
import { filter } from 'rxjs';
import { ReceiptPlanByWarehouseAndCustomer } from '../Interfaces/receipt-plan';
import { FileService } from '../../shared/Services/file.service';
import { User } from '../../shared/Interfaces/user';

@Component({
  selector: 'app-receipt-plan-list',
  standalone: false,
  templateUrl: './receipt-plan-list.component.html',
  styleUrl: './receipt-plan-list.component.css',
})
export class ReceiptPlanListComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);
  private ReceiptPlansService = inject(ReceiptPlanService);
  private FilesService = inject(FileService);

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
  itemsPerPage:number=24;

  ReceiptPlansByWarehouseAndCustomer:ReceiptPlanByWarehouseAndCustomer[]=[];

  ASNFolio:String='';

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
        // if(this.Customer.Name === "UNIPRES"){
        //   this.FilterOption = "1";
        // }
        this.GetASNByWarehouseAndCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetASNByWarehouseAndCustomer(){
    let Filter;

    Filter = {"Customer":this.Customer.ShortName, "Warehouse": this.Warehouse, $or:[{Status:"Active"},{Status:"On Transit"},{Status:"On VLM warehouse"}]};

    this.ReceiptPlansService.GetASNByWarehouseAndCustomer(Filter,this.Customer.Type,this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          this.ReceiptPlansByWarehouseAndCustomer = resp.data;
        }else{
          Swal.fire("Notificación","El cliente no cuenta con ningun ASN registrado","info");
        }
      },error:(err)=>{
        console.log("Error: ",err);
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

  GoToDetails(ASNFolio:string){
    sessionStorage.setItem("ASNFolio",ASNFolio);
    this.router.navigate(['/ReceiptPlan/ReceiptPlanDetail'])
  }

  OnChange(event:any){
    this.MyFile = event.target.files[0];
  }

  UploadFile(){
    // this.FilesService.UploadASNFile(this.MyFile,this.ASNFolio,this.Warehouse,this.User.Employee_ID,this.Token).subscribe({
    //   next:(resp)=>{
    //     Swal.fire("Notificación","Se cargo correctamente el archivo","success");
    //     switch(this.Customer.Name){
    //       case "RABBIT":
    //         this.FilesService.CreateRouteForRABBIT(this.MyFile,this.ASNFolio,this.Warehouse, this.Token).subscribe({
    //           next:(resp)=>{
    //             Swal.fire("Notificación","Se crearon las rutas de manera satisfactoria","success");
    //           },error:(err)=>{
    //             if(err.status === 422){
    //               Swal.fire("Error","El archivo que se cargo es de una fecha antigua, revise el requerimiento","error");
    //             }else{
    //               Swal.fire("Error","Algo impide el procesamiento del requerimeinto","error");
    //             }
    //           }
    //         })
    //         break;
    //     }
        
    //   },error:(err)=>{
    //     Swal.fire("Error","Algo impide la carga del archivo","error");
    //   }
    // });
  }  
}
