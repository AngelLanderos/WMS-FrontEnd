import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer';
import { CustomerService } from '../../customer/Services/customer.service';
import Swal from 'sweetalert2';
import { FileService } from '../../shared/Services/file.service';
import moment from 'moment';
import { User } from '../../shared/Interfaces/user';

@Component({
  selector: 'app-new-shipment-plan',
  standalone: false,
  templateUrl: './new-shipment-plan.component.html',
  styleUrl: './new-shipment-plan.component.css',
})
export class NewShipmentPlanComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);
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
  Filter:any;
  FilterOption:String='1';

  ShipmentPlanFolio:String='';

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

  busqueda:any;
  pages:number[]=[1,1];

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
    this.router.navigate(['ShipmentPlan/ShipmentPlanList']);
  }
  
  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        this.ShipmentPlanFolio = "SP"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
        // this.GetInboundsByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  OnChange(event:any){
    this.MyFile = event.target.files[0];
  }
  
  UploadFile(){
    this.FilesService.UploadShipmentPlanFile(this.MyFile,this.ShipmentPlanFolio,this.Warehouse,this.User.Employee_ID,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se cargo correctamente el archivo","success");
        this.FilesService.CreateShipmentPlanFile(this.MyFile,this.ShipmentPlanFolio,this.Warehouse,this.User.Employee_ID,this.Token).subscribe({
          next:(resp)=>{
            Swal.fire("Notificación","Se creo el Plan de Embarques de manera satisfactoria","success");
          },error:(err)=>{
            Swal.fire("Error","Algo impide la creación del Plan de Embarques","error");
          }
        })
      },error:(err)=>{
        Swal.fire("Error","Algo impide la carga del archivo","error");
      }
    })
  }

}
