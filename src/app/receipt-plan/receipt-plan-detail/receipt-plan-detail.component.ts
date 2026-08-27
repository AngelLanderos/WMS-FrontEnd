import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReceiptPlanService } from '../Services/receipt-plan.service';
import { Customer } from '../../customer/Interfaces/customer';
import { CustomerService } from '../../customer/Services/customer.service';
import Swal from 'sweetalert2';
import { ReceiptPlan } from '../Interfaces/receipt-plan';

@Component({
  selector: 'app-receipt-plan-detail',
  standalone: false,
  templateUrl: './receipt-plan-detail.component.html',
  styleUrl: './receipt-plan-detail.component.css',
})
export class ReceiptPlanDetailComponent implements OnInit {

  private router = inject(Router);
  private ReceiptPlansService = inject(ReceiptPlanService);
  private CustomersService = inject(CustomerService);

  ASNFolio:String='';
  ASNType:String='';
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
  busqueda:any;
  pages:number=1;
  itemsPerPage:number=25;

  ReceiptPlanDetails:ReceiptPlan[]=[];

  OnTransitBand:Boolean=true;

  ngOnInit(): void {
    let AUXASNFolio = sessionStorage.getItem("ASNFolio");
    this.ASNFolio = AUXASNFolio ? AUXASNFolio : '';

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['ReceiptPlan/ReceiptPlanList']);
  }

  GoToASNInbound(){
    sessionStorage.setItem("ASNFolio",this.ASNFolio.valueOf());
    this.router.navigate(['Inbound/NewASNInbound']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        this.GetASNDetails();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetASNDetails(){
    this.ReceiptPlansService.GetASNDetailsByFolio(this.ASNFolio,this.Token).subscribe({
      next:(resp)=>{
        this.ReceiptPlanDetails = resp.data;
        this.ASNType = this.ReceiptPlanDetails[0].Type;
        this.ReceiptPlanDetails.forEach((element)=>{
          if(element.Status !== "On Transit"){
            this.OnTransitBand = false;
          }
        })
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

}
