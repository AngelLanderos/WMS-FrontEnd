import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import { RequirementService } from '../../requirement/Services/requirement.service.js';
import Swal from 'sweetalert2';
import { Requirement, RequirementPickingList } from '../../requirement/Interfaces/requirement.js';
import { ConversionService } from '../../shared/Services/conversion.service.js';
import { PickingService } from '../Services/picking.service.js';
import { Picking } from '../Interfaces/picking.js';
import { User } from '../../shared/Interfaces/user.js';
import { Inspection } from '../../inspection/Interfaces/inspection.js';
import moment from 'moment';
import { InspectionService } from '../../inspection/Services/inspection.service.js';

@Component({
  selector: 'app-picking-detail',
  standalone: false,
  templateUrl: './picking-detail.component.html',
  styleUrl: './picking-detail.component.css'
})
export class PickingDetailComponent implements OnInit{

  private CustomersService =inject(CustomerService);
  private RequirementsService = inject(RequirementService);
  private ConversionsService = inject(ConversionService);
  private PickingsService = inject(PickingService);
  private InspectionsService = inject(InspectionService);

  private router = inject(Router);

  busqueda:any;
  pages:number=1;
  itemsPerPage:number=15;

  Token:String='';
  Warehouse:String='';
  CustomerID:String='';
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

  PickingFolio:String='';
  PickingName:String='';

  PickingDetail:Picking[]=[];
  NewInspections:Inspection[]=[];
  InspectionFolio:String='';

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxPickingFolio = sessionStorage.getItem("PickingFolio");
    this.PickingFolio = AuxPickingFolio ? AuxPickingFolio : '';

    let AuxPickingName = sessionStorage.getItem("PickingName");
    this.PickingName = AuxPickingName ? AuxPickingName : '';

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Picking/PickingList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        this.InspectionFolio = "IN"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
        this.GetPickingDetail();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    });
  }

  GetPickingDetail(){
    this.PickingsService.GetPickingDetails(this.Warehouse,this.Customer.ShortName,this.PickingFolio,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Error","Algo impide obtener la información","error");
        }else{
          this.PickingDetail = resp.data
          console.log("Picking Detail: ",this.PickingDetail);
        }
      },error:(err)=>{
        Swal.fire("Error","Algo impide obtener la información","error");
      }
    })
  }

  GetBoxes(Item:Picking):Number{
    let Boxes:Number=0;
    Boxes = Math.trunc(Item.RequiredQuantity.valueOf() / Item.SNP.valueOf())
    return Boxes;
  }

  GetParts(Item:Picking):Number{
    let Parts:Number=0;
    Parts = Item.RequiredQuantity.valueOf() % Item.SNP.valueOf();
    return Parts;
  }

  EndPicking(){
    let TodayWithTime = new Date(Date.now());
    let TodayWithoutTiem = new Date(TodayWithTime.setHours(0,0,0,0));

    this.PickingDetail.forEach((element)=>{
      if(element.Status !== "No Stock"){
        this.NewInspections.push({
          InspectionFolio: this.InspectionFolio,
          PickingFolio: element.PickingFolio,
          InspectionName: element.PickingName,
          InspectionDate: TodayWithoutTiem,
          RelatedInventory: element.RelatedInventory,
          DeliveryDate: element.DeliveryDate,
          Container: element.Container,
          ItemCode: element.ItemCode,
          ItemCategory: element.ItemCategory,
          Location: element.Location,
          Warehouse: element.Warehouse,
          Customer: element.Customer,
          Status:"Active",
          SKU: element.SKU,
          EAN: element.EAN,
          RAN: element.RAN,
          Description: element.Description,
          PartNumber: element.PartNumber,
          Equivalent: element.Equivalent,
          SNP: element.SNP,
          Invoice: element.Invoice,
          Lot: element.Lot,
          PackingList: element.PackingList,
          SerialNumber: element.SerialNumber,
          Origin: element.Origin,
          Destination: element.Destination,
          ExpirationDate: element.ExpirationDate,
          InspectedExpirationDate:"",
          ManufatureDate: element.ManufatureDate,
          Weight: element.Weight,
          WeightUnit: element.WeightUnit,
          PurchaseOrder: element.PurchaseOrder,
          CustomerPO:element.CustomerPO,
          PickedQuantity: element.RequiredQuantity,
          InspectedQuantity:0,
          CustomerReference: element.CustomerReference,
          UserEmployee_ID: this.User.Employee_ID,
          PalletFolio:element.PalletFolioOrigin,
          InspectedPalletFolio:"",
          PalletNumber:0,
          UserPalletNumber:element.UserPalletNumberOrigin,
          JOB: element.JOB,
          CDN: element.CDN,
          Grade: element.Grade,
          Load: element.Load,
          SlitWidth: element.SlitWidth,
          SlitWidthUnit: element.SlitWidthUnit,
          UnitOfMeasurement:element.UnitOfMeasurement,
          Comment:""
        });
      }
    });

    const RemoveDuplicatesByFields = (Inspections:Inspection[]) => {
      const seen = new  Map();
      
      for(const item of Inspections){
        const key = `${item.PalletFolio}-${item.SerialNumber}-${item.PartNumber}-${item.Invoice}-${item.Lot}-${item.PurchaseOrder}-${item.ExpirationDate === null ? "N/A" : item.ExpirationDate}-${item.JOB}-${item.RelatedInventory}`

        if(!seen.has(key)){
          seen.set(key, item);
        }
      }

      return Array.from(seen.values());
    }

    const UniqueNewInspections = RemoveDuplicatesByFields(this.NewInspections);

    console.log("Unique New Inspections: ",UniqueNewInspections);

    this.InspectionsService.CreateNewInspections(UniqueNewInspections,this.PickingFolio,this.Token).subscribe({
      next:(resp)=>{
        Swal.fire("Notificación","Se creo correctamente el registro de Inspección","success");
        this.router.navigate(["Picking/PickingList"]);
      },error:(err)=>{
        Swal.fire("Error","Algo impide crear el registro de Inspección","error");
      }
    });
  }
}
