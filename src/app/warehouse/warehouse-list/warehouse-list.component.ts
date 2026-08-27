import { Component, inject, OnInit } from '@angular/core';
import { WarehouseService } from '../Services/warehouse.service';
import { audit } from 'rxjs';
import { Warehouse } from '../Interfaces/warehouse';
import Swal from 'sweetalert2';
import { CustomerService } from '../../customer/Services/customer.service.js';
import { Router } from '@angular/router';

@Component({
  selector: 'app-warehouse-list',
  standalone: false,
  templateUrl: './warehouse-list.component.html',
  styleUrl: './warehouse-list.component.css'
})
export class WarehouseListComponent implements OnInit{

  private WarehouseService = inject(WarehouseService);
  private CustomersService = inject(CustomerService);

  private router = inject(Router);

  Token:String='';

  Warehouses:Warehouse[]=[];

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    if(AuxToken){
      this.Token = AuxToken;
    }

    this.GetAllWarehouses();
  }

  GoBack(){
    this.router.navigate(['Home/MainPage']);
  }

  GetAllWarehouses(){
    this.WarehouseService.GetAllWarehouses(this.Token).subscribe({
      next:(resp)=>{
        this.Warehouses = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros de Almacenes","error");
      }
    })
  }

  GoToDetails(Warehouse:String){
    sessionStorage.setItem('WarehouseDetail',Warehouse.toString());

    this.router.navigate(['Warehouse/WarehouseDetail']);
  }

}
