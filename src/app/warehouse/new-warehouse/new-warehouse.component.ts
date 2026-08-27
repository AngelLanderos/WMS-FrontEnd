import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ZipCodesService } from '../../shared/Services/zip-codes.service';
import { ZipCodes } from '../../shared/Interfaces/zip-codes';
import Swal from 'sweetalert2';
import { Warehouse } from '../Interfaces/warehouse';
import { WarehouseService } from '../Services/warehouse.service';

@Component({
  selector: 'app-new-warehouse',
  standalone: false,
  templateUrl: './new-warehouse.component.html',
  styleUrl: './new-warehouse.component.css'
})
export class NewWarehouseComponent implements OnInit{

  private ZipCodeService = inject(ZipCodesService);
  private WarehousesService = inject(WarehouseService);

  NewWarehouseForm = new FormGroup({
    Name: new FormControl('',Validators.required),
    ZipCode: new FormControl('',Validators.required),
    Country: new FormControl({value:'Mexico', disabled:true},Validators.required),
    State: new FormControl({value:"0",disabled:true},Validators.required),
    Municipality: new FormControl({value:"0",disabled:true},Validators.required),
    City: new FormControl({value:"",disabled:true}),
    Colony: new FormControl({value:"",disabled:true},Validators.required),
    Street: new FormControl({value:"",disabled:true},Validators.required),
    NumberOut: new FormControl({value:"",disabled:true},Validators.required),
    NumberIn: new FormControl({value:"",disabled:true})   
  });

  NewWarehouse:Warehouse={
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

  Token:String='';
  States:String[]=[];
  Municipalitys:String[]=[];
  ZipCodes:ZipCodes[]=[];

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    if(AuxToken){
      this.Token = AuxToken;
    }
  }

  OnSubmit(){
    this.NewWarehouse={
      Name: String(this.NewWarehouseForm.value.Name),
      ZipCode: Number(this.NewWarehouseForm.value.ZipCode),
      Country: String(this.NewWarehouseForm.value.Country),
      State: String(this.NewWarehouseForm.value.State),
      Municipality: String(this.NewWarehouseForm.value.Municipality),
      City: String(this.NewWarehouseForm.value.City),
      Colony: String(this.NewWarehouseForm.value.Colony),
      Street: String(this.NewWarehouseForm.value.Street),
      Number:{
        Out: String(this.NewWarehouseForm.value.NumberOut),
        In: String(this.NewWarehouseForm.value.NumberIn)
      },
      Status:true
    }

    this.WarehousesService.CreateNewWarehouse(this.NewWarehouse, this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","El almacén se creo de manera satisfactoria","success");
        this.NewWarehouseForm.reset();
      },error:(err)=>{
        Swal.fire("Error","No fue posible crear el almacén","error");
      }
    })
    console.log(this.NewWarehouseForm.value);
  }

  GetZipCode(){
    this.States=[];
    this.Municipalitys=[];
    this.ZipCodeService.FindZipCode(Number(this.NewWarehouseForm.value.ZipCode),this.Token).subscribe({
      next:(resp)=>{
        this.ZipCodes = resp.data;
        this.NewWarehouseForm.enable();
        this.ZipCodes.forEach((element)=>{
          if(!this.States.includes(element.d_estado)){
            this.States.push(element.d_estado);
          }

          if(!this.Municipalitys.includes(element.D_mnpio)){
            this.Municipalitys.push(element.D_mnpio);
          }
        });

        this.NewWarehouseForm.patchValue({
          State: String(this.States[0]),
          Municipality:String(this.Municipalitys[0])
        })
        console.log(resp.data);
      },error:(err)=>{
        Swal.fire("Error","El código postal no se reconoce, por favor reviselo","error");
      }
    })
  }

}
