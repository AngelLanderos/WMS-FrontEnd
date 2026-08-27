import { Component, inject, OnInit, signal } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer';
import { Router } from '@angular/router';
import { User } from '../../shared/Interfaces/user';
import { CreateExcel, exportExcel } from '../../shared/Utilities/exportExcel';
import { CustomerService } from '../../customer/Services/customer.service';
import { ConversionService } from '../../shared/Services/conversion.service';
import { InventoryService } from '../Services/inventory.service';
import Swal from 'sweetalert2';
import { ReceiptPlanService } from '../../receipt-plan/Services/receipt-plan.service';
import { ASNForHovo } from '../../receipt-plan/Interfaces/receipt-plan';
import { InventoryForHovo, ReservedInventoryForHOVO } from '../Interfaces/inventory';
import { HOVOExcelReport, SpecialReporHOVO } from '../../shared/Interfaces/general-response';
import moment from 'moment';

@Component({
  selector: 'app-special-inventory-report',
  standalone: false,
  templateUrl: './special-inventory-report.component.html',
  styleUrl: './special-inventory-report.component.css',
})
export class SpecialInventoryReportComponent implements OnInit{

  private CustomersService = inject(CustomerService);
  private InventorysService = inject(InventoryService);
  private ConversionsService = inject(ConversionService);
  private ReceiptsPlanService = inject(ReceiptPlanService);

  private router = inject(Router);

  InventoryID = signal('');

  busqueda:any;
  pages:number=1;
  itemsPerPage:number=20;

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

  SpecialReporHOVO:SpecialReporHOVO[]=[];

  ExcelReport:HOVOExcelReport[]=[];

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    // let AuxFilterOption = sessionStorage.getItem("FilterOption");
    // this.FilterOption = AuxFilterOption ? AuxFilterOption : '';

    // let AuxDataValue = sessionStorage.getItem("DataValue");
    // this.DataValue = AuxDataValue ? AuxDataValue : '';
    // this.InventoryID.set(this.DataValue.valueOf()!);

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : ''

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['Inventory/InventoryList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        if(this.Customer.ShortName === 'HOVO'){
          console.log("HOVO");
          this.GetASNHOVO();
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  GetReservedInventoryHOVO(){
    this.InventorysService.GetReservedInventoryForHOVO(this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          this.SpecialReporHOVO = [...this.SpecialReporHOVO,...resp.data];
        }
      },error:(err)=>{
        
      }
    })
  }

  GetInventoryHOVO(){
    this.InventorysService.GetInventoryForHOVO(this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          this.SpecialReporHOVO = [...this.SpecialReporHOVO,...resp.data];
        }
        this.GetReservedInventoryHOVO();
      },error:(err)=>{
      }
    })
  }

  GetASNHOVO(){
    this.ReceiptsPlanService.GetASNForHOVO(this.Token).subscribe({
      next:(resp)=>{
        if(resp !== null){
          this.SpecialReporHOVO = resp.data;
        }
        this.GetInventoryHOVO();
      },error:(err)=>{

      }
    })
  }

  ConcatText(Aux:String[]){
    let result = Aux[0];

    for(let i=1;i<Aux.length;i++){
      result+="_"+Aux[i];
    }

    return result;
  }

  ExportExcel(){
    let CustomerName;
    if(this.Customer.ShortName === "MOLITEC"){
      CustomerName = this.Customer.ShortName.slice(0,4);
    }else{
      CustomerName = this.Customer.ShortName.slice(0,3);
    }

    this.SpecialReporHOVO.forEach((element) =>{
      console.log("Elemet: ",element);
      this.ExcelReport.push({
        PurchaseOrder:element._id.PurchaseOrder,
        Container:element._id.Container,
        Folio:element._id.Folio,
        Load:element._id.Load,
        Carrier:"TRANSMIXA",
        Date:element._id.Date,
        Status:element.Status,
        PalletNumber:element._id.PalletNumber,
        Equivalent:element._id.Equivalent,
        PartNumber:element._id.PartNumber,
        Description:element._id.Description,
        Grade:element._id.Grade,
        SlitWidth:element._id.SlitWidth,
        SlitWidthUnit:element._id.SlitWidthUnit,
        TotalLB:element.TotalLB,
        WeightUnit:element._id.WeightUnit,
        RollsQty:element.Serials.length,
        Rolls: this.ConcatText(element.Serials),
        TotalKG:element.TotalKG,
        Unit:"kg",
        Lot:element._id.Lot,
        RequirementFolio:(element.Status === "PENDINGOUT" ? element._id.RequirementFolio : "N/A"),
        DonaldsonPO:(element.Status === "PENDINGOUT" ? element._id.CustomerPO :"N/A"),
        ShipDate:(element.Status === "PENDINGOUT" ? element._id.DeliveryDate : "N/A"),
        ShippingTo:(element.Status === "PENDINGOUT" ? element._id.ShipTo : "N/A")
      })
    })

    CreateExcel([["Company:","LOGISTEED México Logistics"],["Type:","Inventory Report"],["Consult_Date:", moment().format("DD/MM/YYYY HH:mm:ss")],["WHS:",this.Warehouse],["Customer:",this.Customer.FullName]],this.ExcelReport,`Inventory_Report_${this.Customer.ShortName}`);
  }

  StatusColor(Status:String):string{
    let result = '#FFFFFF'

    switch(Status){
      case 'INPENDING':
        result = '#4DA3FF'
        break;
      case 'INVENTORY':
        result = '#4CAF50'
        break;
      case 'PENDINGOUT':
        result = '#FFD54F'
        break;
      default:
        result = '#FFFFFF'
        break;
    }

    return result;
  }

}
