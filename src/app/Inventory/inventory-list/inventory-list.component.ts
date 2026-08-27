import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Warehouse } from '../../warehouse/Interfaces/warehouse';
import { CustomerService } from '../../customer/Services/customer.service.js';
import { Customer } from '../../customer/Interfaces/customer.js';
import Swal from 'sweetalert2';
import { Inventory, InventoryByCustomerAndOtherData, InventoryWithRealtedInbound } from '../Interfaces/inventory.js';
import { InventoryService } from '../Services/inventory.service.js';
import { FileService } from '../../shared/Services/file.service.js';
import { User } from '../../shared/Interfaces/user';
import { LabelPallet } from '../../inbounds/Interfaces/inbound-pallet-in';
import { PDFMakeService } from '../../shared/Services/pdfmake.service';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel';
import moment from 'moment';

@Component({
  selector: 'app-inventory-list',
  standalone: false,
  templateUrl: './inventory-list.component.html',
  styleUrl: './inventory-list.component.css'
})
export class InventoryListComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private InventorysService = inject(InventoryService);
  private FilesService = inject(FileService);
  private PDFMakeServices = inject(PDFMakeService);

  private router = inject(Router);

  busqueda:any;
  pages:number=1;
  itemsPerPage:number=24;

  MyFile:File = new File([""],'file');

  Filter:any;
  FilterOption:String='5';

  Token:String = '';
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
  Warehouse:String = '';

  OtherDataInventory:InventoryByCustomerAndOtherData[]=[];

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
    InUse: false,
    Status: "",
    Mail: "",
    Department: "",
    Area: "",
    SelectedWarehouse:""
  }

  Labels:LabelPallet[]=[];
  InventoryWithRealtedInbounds:Inventory[]=[];

  Inventory:Inventory[]=[];

  ngOnInit(): void {
    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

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
        this.Customer.ShortName === "RABBIT" ? this.FilterOption = "12" : '';
        this.GetInventoryByCustomer();
        this.GetAllInventoryByCustomer();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetInventoryByCustomer(){
    this.OtherDataInventory = [];
    switch(this.FilterOption){
      case '3': //SKU
        this.Filter = "$SKU";
        break;
      case '4': //EAN
        this.Filter = "$EAN";
        break;
      case '5': //N°. Parte
        this.Filter = {"$ifNull":["$PartNumber",{"ifNull":["$Equivalent",false]}]};
        break;
      case '6': //Factura
        this.Filter = "$Invoice";
        break;
      case '7': //Lote
        this.Filter = "$Lot";
        break;
      case '8': //N°. Serial
        this.Filter = "$SerialNumber";
        break;
      case '9': //Packing List
        this.Filter = "$PackingList";
        break;
      case '10': //Origen
        this.Filter = "$Origin";
        break;
      case '11': //Destino
        this.Filter = "$Destination";
        break;
      case '12':
        this.Filter = "$Description"
        break;
      case '13':
        this.Filter = "$Location"
        break;
      case '14':
        this.Filter = "$Load";
        break;
      case '15':
        this.Filter = "$Customer";
        break;
    }
    if(this.FilterOption !== '2'){
      this.InventorysService.GetInventoryByCustomerAndOtherData(this.Customer.ShortName,this.Warehouse,this.Filter,this.Token).subscribe({
        next:(resp)=>{
          if(resp === null){
            Swal.fire("Notificación","No hay inventario registrado para este cliente","info");
          }else{
            // console.log(resp);
            this.OtherDataInventory = resp.data;
            // console.log(this.OtherDataInventory);
          }
          
        },error:(err)=>{
          Swal.fire("Error","Algo impide obtener la infromación","error");
        }
      })
    }

    this.GetAllInventoryByCustomer();
  }

  GoToDetails(DataValue:string){
    sessionStorage.setItem('FilterOption', this.FilterOption.toString());
    sessionStorage.setItem('DataValue',DataValue);
    this.router.navigate(['/Inventory/InventoryDetail']);
  }

  OnChange(event:any){
    this.MyFile = event.target.files[0];
  }
  
  UploadFile(){
    this.FilesService.UploadInitialInventoryFile(this.MyFile,this.Warehouse,this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se cargo correctamente el archivo","success");
        this.FilesService.SetInitialInventory(this.MyFile,this.Warehouse,this.Customer.ShortName,this.Token).subscribe({
          next:(resp)=>{
            Swal.fire("Notificación","Se creó el inventario de manera satisfactoria","success");
            this.GetInventoryByCustomer();
            this.GetAllInventoryByCustomer();
          },error:(err)=>{

          }
        })
      },error:(err)=>{
        Swal.fire("Error","Algo impide la carga del archivo","error");
      }
    });
  }

  SetAllLabels(){
    let Filter = {Customer:this.Customer.ShortName,Stock:{$gt:0},Warehouse:this.Warehouse};
    let Date, Year, Month, Day;
    let Aux:LabelPallet={
      InboundDate:"",
      PalletFolio:"",
      Container:"",
      PalletNumber:"",
      IMMEX:false,
      Load:"",
      Grade:"",
      Invoice:[],
      PartNumber:[],
      Equivalent:[],
      SerialNumber:[],
      WeightUnit:'',
      NetWeight:0,
      Tare:0,
      Origin:"",
      Destination:"",
      Lot:[],
      PackingList:"",
      Description:[],
      ManufactureDate:[],
      ExpirationDate:[],
      PurchaseOrder:[],
      SlitWidth:0,
      SlitWidthUnit:"",
      Total:0
    }
    this.InventorysService.GetInventoryWithRealtedInbound(Filter, this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Advertencia","No hay inventario disponible","warning");
        }else{
          this.InventoryWithRealtedInbounds = resp.data;
          console.log("Inventario: ",this.InventoryWithRealtedInbounds);
          this.InventoryWithRealtedInbounds.forEach((element) => {
            Date = element.PalletFolio.slice(1,7);
            Year = Date.slice(0,2);
            Month = Date.slice(2,4);
            Day = Date.slice(4,6);
            if(this.Labels.length<1){
              Aux.InboundDate = Day+"-"+Month+"-20"+Year;
              Aux.PalletFolio = element.PalletFolio;
              Aux.Container = element.Container;
              Aux.PalletNumber = element.UserPalletNumber;
              Aux.Tare = element.TareWeight;
              Aux.WeightUnit = element.FinalWeightUnit;
              Aux.IMMEX = element.IMMEX;
              Aux.Load = element.Load;
              Aux.Grade = element.Grade;
              Aux.SlitWidth = 0;
              Aux.SlitWidthUnit = "";
              Aux.Total = element.Stock;
              (element.Invoice === "N/A" || element.Invoice === "" ? "" : Aux.Invoice.push(element.Invoice));
              (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : Aux.PartNumber.push(element.PartNumber));
              (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : Aux.Equivalent.push(element.Equivalent));
              (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : Aux.SerialNumber.push(element.SerialNumber));
              (element.InitWeight === 0 ? "" : Aux.NetWeight = Number(element.FinalWeight.toFixed(2)));
              (element.Origin === "N/A" || element.Origin === "" ? "" : Aux.Origin = element.Origin);
              (element.Destination === "N/A" || element.Destination === "" ? "" : Aux.Destination = element.Destination);
              (element.Lot === "N/A" || element.Lot === "" ? "" : Aux.Lot.push(element.Lot));
              (element.PackingList === "N/A" || element.PackingList === "" ? "" : Aux.PackingList = element.PackingList);
              (element.Description === "N/A" || element.Description === "" ? "" : Aux.Description.push(element.Description));
              (element.ManufatureDate === null ? "" : Aux.ManufactureDate.push(element.ManufatureDate.toString().split(/T/)[0]));
              (element.ExpirationDate === null ? "" : Aux.ExpirationDate.push(element.ExpirationDate.toString().split(/T/)[0]));
              (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : Aux.PurchaseOrder.push(element.PurchaseOrder));
            
              this.Labels.push(Aux);
            }else{
              let exist = false;
              for(let i=0;i<this.Labels.length;i++){
                if(this.Labels[i].PalletFolio === element.PalletFolio){
                  exist = true;
                  Aux.Total += element.Stock;
                  (element.Invoice === "N/A" || element.Invoice === "" ? "" : this.Labels[i].Invoice.push(element.Invoice));
                  (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : this.Labels[i].PartNumber.push(element.PartNumber));
                  (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : this.Labels[i].Equivalent.push(element.Equivalent));
                  (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : this.Labels[i].SerialNumber.push(element.SerialNumber));
                  (element.Lot === "N/A" || element.Lot === "" ? "" : this.Labels[i].Lot.push(element.Lot));
                  (element.Description === "N/A" || element.Description === "" ? "" : this.Labels[i].Description.push(element.Description));
                  (element.ManufatureDate === null ? "" : this.Labels[i].ManufactureDate.push(element.ManufatureDate.toString().split(/T/)[0]));
                  (element.ExpirationDate === null ? "" : this.Labels[i].ExpirationDate.push(element.ExpirationDate.toString().split(/T/)[0]));
                  (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : this.Labels[i].PurchaseOrder.push(element.PurchaseOrder));
                  break;
                }
              }
            
              if(!exist){
                Date = element.PalletFolio.slice(1,7);
                Year = Date.slice(0,2);
                Month = Date.slice(2,4);
                Day = Date.slice(4,6);
                Aux.InboundDate = Day+"-"+Month+"-20"+Year;
                console.log(Aux.InboundDate);
                Aux.PalletFolio = element.PalletFolio;
                Aux.Container = element.Container;
                Aux.PalletNumber = element.UserPalletNumber;
                Aux.Tare = element.TareWeight;
                Aux.WeightUnit = element.FinalWeightUnit;
                Aux.IMMEX = element.IMMEX;
                Aux.Load = element.Load;
                Aux.Grade = element.Grade;
                Aux.SlitWidth = 0;
                Aux.SlitWidthUnit = "";
                Aux.Total = element.Stock;
                (element.Invoice === "N/A" || element.Invoice === "" ? "" : Aux.Invoice.push(element.Invoice));
                (element.PartNumber === "N/A" || element.PartNumber === "" ? "" : Aux.PartNumber.push(element.PartNumber));
                (element.Equivalent === "N/A" || element.Equivalent === "" ? "" : Aux.Equivalent.push(element.Equivalent));
                (element.SerialNumber === "N/A" || element.SerialNumber === "" ? "" : Aux.SerialNumber.push(element.SerialNumber));
                (element.InitWeight === 0 ? "" : Aux.NetWeight = Number(element.FinalWeight.toFixed(2)));
                (element.Origin === "N/A" || element.Origin === "" ? "" : Aux.Origin = element.Origin);
                (element.Destination === "N/A" || element.Destination === "" ? "" : Aux.Destination = element.Destination);
                (element.Lot === "N/A" || element.Lot === "" ? "" : Aux.Lot.push(element.Lot));
                (element.PackingList === "N/A" || element.PackingList === "" ? "" : Aux.PackingList = element.PackingList);
                (element.Description === "N/A" || element.Description === "" ? "" : Aux.Description.push(element.Description));
                (element.ManufatureDate === null ? "" : Aux.ManufactureDate.push(element.ManufatureDate.toString().split(/T/)[0]));
                (element.ExpirationDate === null ? "" : Aux.ExpirationDate.push(element.ExpirationDate.toString().split(/T/)[0]));
                (element.PurchaseOrder === "N/A" || element.PurchaseOrder === "" ? "" : Aux.PurchaseOrder.push(element.PurchaseOrder));
              
                this.Labels.push(Aux);
              }
            }
          
            Aux={
              InboundDate:"",
              PalletFolio:"",
              Container:"",
              PalletNumber:"",
              IMMEX:false,
              Load:"",
              Grade:"",
              Invoice:[],
              PartNumber:[],
              Equivalent:[],
              SerialNumber:[],
              WeightUnit:'',
              NetWeight:0,
              Tare:0,
              Origin:"",
              Destination:"",
              Lot:[],
              PackingList:"",
              Description:[],
              ManufactureDate:[],
              ExpirationDate:[],
              PurchaseOrder:[],
              SlitWidth:0,
              SlitWidthUnit:"",
              Total:0
            }
          });
          this.PrintLabels();
        }
      },error:(err)=>{
        Swal.fire("Error","No se pude obtener la información","error");
      }
    })

    

    
  }

  PrintLabels(){
    
    for(let i=0;i<this.Labels.length;i++){
      let AuxDate;
      let AuxInvoice = this.Labels[i].Invoice.filter((item, index) => this.Labels[i].Invoice.indexOf(item) === index);
      let AuxPartes = this.Labels[i].PartNumber.filter((item, index) => this.Labels[i].PartNumber.indexOf(item) === index);
      let AuxEquivalents = this.Labels[i].Equivalent.filter((item, index) => this.Labels[i].Equivalent.indexOf(item) === index);
      let AuxSerial = this.Labels[i].SerialNumber.filter((item, index) => this.Labels[i].SerialNumber.indexOf(item) === index);
      let AuxLot = this.Labels[i].Lot.filter((item, index) => this.Labels[i].Lot.indexOf(item) === index);
      let AuxDescription = this.Labels[i].Description.filter((item, index) => this.Labels[i].Description.indexOf(item) === index);
      let AuxManufactureDate = this.Labels[i].ManufactureDate.filter((item, index) => this.Labels[i].ManufactureDate.indexOf(item) === index);
      let AuxExpirationDate = this.Labels[i].ExpirationDate.filter((item, index) => this.Labels[i].ExpirationDate.indexOf(item) === index);
      let AuxPurchaseOrder = this.Labels[i].PurchaseOrder.filter((item, index) => this.Labels[i].PurchaseOrder.indexOf(item) === index)
      let NetWeightAux = this.Labels[i].NetWeight;
      
      this.Labels[i].Invoice = AuxInvoice;
      this.Labels[i].PartNumber = AuxPartes;
      this.Labels[i].SerialNumber = AuxSerial;
      this.Labels[i].Lot = AuxLot;
      this.Labels[i].Description = AuxDescription;
      this.Labels[i].ManufactureDate = AuxManufactureDate;
      this.Labels[i].ExpirationDate = AuxExpirationDate;
      this.Labels[i].PurchaseOrder = AuxPurchaseOrder;
      this.Labels[i].Equivalent = AuxEquivalents;
      (this.Customer.ShortName === "HOVO" ? this.Labels[i].NetWeight = Math.round(NetWeightAux) : "")
    }
    console.log("Etiquetas: ",this.Labels);
    this.PDFMakeServices.SetLabelInfoArray(this.Labels);
    
    this.PDFMakeServices.setSizeAndMarginsAndOrientationArray('LETTER',[20,20],'landscape',this.Customer.ShortName,this.Customer.LabelType.valueOf() === 7 ? 15 : this.Customer.LabelType.valueOf(),true);
    this.PDFMakeServices.clearLabel();
    this.Labels=[];
  }

  GetAllInventoryByCustomer(){
    let Filter = {Stock:{$gt:0},Warehouse:this.Warehouse,Customer:this.Customer.ShortName};
    let Sort;

    switch(this.FilterOption){
      case '3': //SKU
        Sort = {SKU: 1};
        break;
      case '4': //EAN
        Sort = {EAN: 1};
        break;
      case '5': //PartNumber
        Sort = {PartNumber: 1};
        break;
      case '6': //Invoice
        Sort = {Invoice: 1};
        break;
      case '7': //Lot
        Sort = {Lot: 1};
        break;
      case '8': //SerialNumber
        Sort = {SerialNumber: 1};
        break;
      case '9': //PackingList
        Sort = {PackingList: 1};
        break;
      case '10': //Origin
        Sort = {Origin: 1};
        break;
      case '11': //Destination
        Sort = {Destination: 1};
        break;
      case '12': //Description
        Sort = {Description: 1};
        break;
      case '13': //Location
        Sort = {Location: 1};
        break;
      case '14':
        Sort = {Load:1};
        break;
      case '15':
        Sort = {Customer: 1}
        break
    }

    this.InventorysService.GetInventoryDetails(Filter,Sort,2,this.Token).subscribe({
      next:(resp)=>{
        this.Inventory = resp.data;
        // console.log("All Inventory",this.Inventory);
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los detalles del recibo seleccionado","error");
      }
    });
  }

  ExportExcel(){
    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inventory Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.Inventory,`${this.Customer.ShortName}`);
  }

  ShowButtons(Op:number){
    const isDev = this.User.Area === "DEVELOPMENT";
    const isHOVO = this.Customer.ShortName === "HOVO";
    let result;
    switch(Op){
      case 1:
        if(isDev)
          result = 'col-2';
        else
          result = isHOVO ? 'col-3' : 'col-4'
        break;
      case 2:
        if(isDev)
          result = 'col-2';
        else
          result = 'col-4';
        break;
      case 3:
        if(isDev)
          result = isHOVO ? 'col-4' : 'col-6';
        else
          result = isHOVO ? 'col-3' : 'col-4';
        break;
    }

    return result;
  }

  SetInventoryInboundDate(){
    this.InventorysService.SetInboundDate(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se actualizaron las fecha de entrada del inventario","success");
      },error:(err)=>{

      }
    })
  }

  CreateGeneralInventory(){
    this.InventorysService.CreateGeneralInventory(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        console.log("General Inventory: ",resp.data);
        Swal.fire("Notificación","Se actualizaron las fecha de entrada del inventario","success");
      },error:(err)=>{

      }
    });
  }

  GetConsolidatedInventory(){
    this.InventorysService.GetConsolidatedInventory(this.Customer.ShortName,this.Token).subscribe({
      next:(resp)=>{
        console.log("General Inventory: ",resp.data);
        Swal.fire("Notificación","Se actualizaron las fecha de entrada del inventario","success");
      },error:(err)=>{

      }
    });
  }

}
