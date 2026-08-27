import { Component, inject, OnInit } from '@angular/core';
import { WarehouseService } from '../Services/warehouse.service.js';
import { Warehouse } from '../Interfaces/warehouse.js';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ZipCodesService } from '../../shared/Services/zip-codes.service.js';
import { ZipCodes } from '../../shared/Interfaces/zip-codes.js';

@Component({
  selector: 'app-warehouse-detail',
  standalone: false,
  templateUrl: './warehouse-detail.component.html',
  styleUrl: './warehouse-detail.component.css'
})
export class WarehouseDetailComponent implements OnInit{

  private WarehousesService = inject(WarehouseService);
  private ZipCodeService = inject(ZipCodesService);

  private router = inject(Router);

  EditWarehouseForm = new FormGroup({
    Name: new FormControl({value:'',disabled:true}, Validators.required),
    ZipCode: new FormControl({value:0,disabled:true}, Validators.required),
    Country: new FormControl({value:'',disabled:true}, Validators.required),
    State: new FormControl({value:'',disabled:true}, Validators.required),
    Municipality: new FormControl({value:'',disabled:true}, Validators.required),
    City: new FormControl({value:'',disabled:true}, Validators.required),
    Colony: new FormControl({value:'',disabled:true}, Validators.required),
    Street: new FormControl({value:'',disabled:true}, Validators.required),
    InNumber: new FormControl({value:'',disabled:true}, Validators.required),
    OutNumber: new FormControl({value:'',disabled:true}, Validators.required),
    Status: new FormControl({value:false,disabled:true},Validators.required)
  });


  WarehouseName:String='';
  Token:String='';

  Warehouse:Warehouse={
    Name: "",
    ZipCode: 0,
    Country: "",
    State: "",
    Municipality: "",
    City: "",
    Colony: "",
    Street: "",
    Number: {
      Out: "",
      In: ""
    },
    Status:false
  }

  ZipCodes:ZipCodes[]=[];
  States:String[]=[];
  Municipalitys:String[]=[];
  Colonys:String[]=[];

  EditWarehouse:Boolean=false;

  ngOnInit(): void {
    let AuxWarehouseName = sessionStorage.getItem('WarehouseDetail');
    this.WarehouseName = AuxWarehouseName ? AuxWarehouseName : '';

    let AuxToken = sessionStorage.getItem('JWT');
    this.Token = AuxToken ? AuxToken : '';

    this.GetWarehouseDetials();
  }


  GetWarehouseDetials(){
    this.WarehousesService.GetOneWarehouse(this.WarehouseName, this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire('Error',"No se encontro el alamcén seleccionado","warning");
        }else{
          this.Warehouse = resp.data; 
          this.EditWarehouseForm.setValue({
            Name: String(this.Warehouse.Name),
            ZipCode: Number(this.Warehouse.ZipCode),
            Country: String(this.Warehouse.Country),
            State: String(this.Warehouse.State),
            Municipality: String(this.Warehouse.Municipality),
            City: String(this.Warehouse.City),
            Colony: String(this.Warehouse.Colony),
            Street: String(this.Warehouse.Street),
            InNumber: (String(this.Warehouse.Number.In)==="null"?'':String(this.Warehouse.Number.In)),
            OutNumber: String(this.Warehouse.Number.Out),
            Status: Boolean(this.Warehouse.Status)
          });

          this.FindZipCode();
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide realizar la busqueda de la información","error");
      }
    })
  }

  GoBack(){
    this.router.navigate(['Warehouse/WarehouseList']);
  }

  EnableFormToEdit(){
    if(this.EditWarehouse){
      this.EditWarehouseForm.controls["Name"].enable();
      this.EditWarehouseForm.controls["ZipCode"].enable();
      this.EditWarehouseForm.controls["State"].enable();
      this.EditWarehouseForm.controls["Municipality"].enable();
      this.EditWarehouseForm.controls["City"].enable();
      this.EditWarehouseForm.controls["Colony"].enable();
      this.EditWarehouseForm.controls["Street"].enable();
      this.EditWarehouseForm.controls["InNumber"].enable();
      this.EditWarehouseForm.controls["OutNumber"].enable();
      this.EditWarehouseForm.controls["Status"].enable();
    }else{
      this.EditWarehouseForm.disable();
    }
  }

  FindZipCode(){
    this.States = [];
    this.Municipalitys = [];
    this.Colonys = [];
    this.ZipCodeService.FindZipCode(Number(this.EditWarehouseForm.value.ZipCode),this.Token).subscribe({
      next:(resp)=>{
        this.ZipCodes = resp.data;
        this.ZipCodes.forEach((element)=>{
          if(!this.States.includes(element.d_estado)){
            this.States.push(element.d_estado);
          }

          if(!this.Municipalitys.includes(element.D_mnpio)){
            this.Municipalitys.push(element.D_mnpio);
          }

          if(!this.Colonys.includes(element.d_asenta)){
            this.Colonys.push(element.d_asenta);
          }
        })
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los Códigos Postales","error");
      }
    })
  }

  OnSubmit(){
    this.Warehouse={
      Name: String(this.EditWarehouseForm.value.Name),
      ZipCode: Number(this.EditWarehouseForm.value.ZipCode),
      Country: (this.EditWarehouseForm.controls["Country"].disabled ? "México": String(this.EditWarehouseForm.value.Country)),
      State: String(this.EditWarehouseForm.value.State),
      Municipality: String(this.EditWarehouseForm.value.Municipality),
      City: String(this.EditWarehouseForm.value.City),
      Colony: String(this.EditWarehouseForm.value.Colony),
      Street: String(this.EditWarehouseForm.value.Street),
      Number:{
        Out: String(this.EditWarehouseForm.value.OutNumber),
        In: String(this.EditWarehouseForm.value.InNumber)
      },
      Status:false
    }

    this.WarehousesService.UpdateOneWarehouse(this.Warehouse, this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizo correctamente la información del Almacén","success");
      },error:(err)=>{
        Swal.fire("Error","Algo salio mal al actualizar la información","error");
      }
    })
  }

}
