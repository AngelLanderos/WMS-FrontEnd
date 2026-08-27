import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer';
import { CustomerService } from '../../customer/Services/customer.service';
import { User } from '../../shared/Interfaces/user';
import { PartNumbersOfShipmentPlanByDay, ShipmentPlan } from '../Interfaces/shipment-plan';
import { ShipmentPlanService } from '../Services/shipment-plan.service';
import Swal from 'sweetalert2';
import moment from 'moment';
import { Outbound } from '../../outbound/Interfaces/outbound';
import { OutboundService } from '../../outbound/Services/outbound.service';

@Component({
  selector: 'app-shipment-plan-update',
  standalone: false,
  templateUrl: './shipment-plan-update.component.html',
  styleUrl: './shipment-plan-update.component.css',
})
export class ShipmentPlanUpdateComponent implements OnInit{

  private router = inject(Router);
  private CustomersService = inject(CustomerService);
  private ShipmentsPlanService = inject(ShipmentPlanService);
  private OutboundsService = inject(OutboundService);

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
  ScheduledDeliveryDate:String='';
  ShowScheduledDeliveryDate:String='';

  ShipmentPlanDetailByDay:ShipmentPlan[]=[];


  Filter:any;
  FilterOption:String='1';
  busqueda:any;
  pages:number=1;
  itemsPerPage:number=15;

  PackingBand:Boolean = false;
  PackingRAN1:String = '';
  PackingRAN2:String = '';

  InspectionBand:Boolean = true;
  InspectionRAN1:String = '';
  InspectionRAN2:String = '';

  ClosedBand:Boolean = true;
  ClosedRAN1:String = '';
  ClosedRAN2:String = '';

  ShippedBand:Boolean = true;
  ShippedRAN1:String = '';
  ShippedRAN2:String = '';
  
  Outbounds:Outbound[]=[];
  OutboundFolio:String='';

  PartsNumbersOfShipmentPlanByDay:PartNumbersOfShipmentPlanByDay[]=[];

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem("JWT");
    this.Token = AuxToken ? AuxToken : '';

    let AuxUser = sessionStorage.getItem("User");
    this.User = AuxUser ? JSON.parse(AuxUser) : "";

    let AuxCustomerID = sessionStorage.getItem("Customer");
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem("Warehouse");
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxScheduledDeliveryDate = sessionStorage.getItem("ScheduledDeliveryDate");
    this.ScheduledDeliveryDate = AuxScheduledDeliveryDate ? AuxScheduledDeliveryDate : '';

    let AuxDate = this.ScheduledDeliveryDate.split(/T/)[0].split(/\-/);

    this.ShowScheduledDeliveryDate = AuxDate[2]+"/"+AuxDate[1]+"/"+AuxDate[0];

    this.GetOneCustomer();
  }

  GoBack(){
    this.router.navigate(['ShipmentPlan/ShipmentPlanList']);
  }

  GetOneCustomer(){
    this.CustomersService.GetOneCustomer(this.CustomerID,this.Token).subscribe({
      next:(resp)=>{
        this.Customer = resp.data;
        sessionStorage.setItem('OutboundFolio',"O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3))
        this.OutboundFolio = "O"+moment().format('YYMMDDhhmmss') + this.Customer.ShortName.slice(0,3);
        this.GetShipmentPlanDetailsByDay();
        this.GetPartsNumbersOfShipmentPlanByDay();
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener los registros del Cliente","error")
      }
    })
  }

  SwitchBetweenFeatures(){
    switch(this.FilterOption){
      case "1":
        this.PackingBand = false;
        this.InspectionBand = true;
        this.ClosedBand = true;
        this.ShippedBand = true;
        break;
      case "2":
        this.PackingBand = true;
        this.InspectionBand = false;
        this.ClosedBand = true;
        this.ShippedBand = true;
        break;
      case "3":
        this.PackingBand = true;
        this.InspectionBand = true;
        this.ClosedBand = false;
        this.ShippedBand = true;
        break;
      case "4":
        this.PackingBand = true;
        this.InspectionBand = true;
        this.ClosedBand = true;
        this.ShippedBand = false;
        break;
      default:
        this.PackingBand = false;
        this.InspectionBand = true;
        this.ClosedBand = true;
        this.ShippedBand = true;
        break;
    }
    // this.GetShipmentPlanByDayUPM();
  }

  GetShipmentPlanDetailsByDay(){
    this.ShipmentsPlanService.GetShipmentPlanDetailsByDay(this.ScheduledDeliveryDate,this.Token).subscribe({
      next:(resp)=>{
        this.ShipmentPlanDetailByDay = resp.data;
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener la información","error")
      }
    })
  }

  GetPartsNumbersOfShipmentPlanByDay(){
    this.ShipmentsPlanService.GetPartsNumbersOfShipmentPlanByDay(this.Customer.ShortName,this.ScheduledDeliveryDate,this.Token).subscribe({
      next:(resp)=>{
        if(resp === null){
          Swal.fire("Error","No fue posible obtener la información","error");
        }else{
          this.PartsNumbersOfShipmentPlanByDay = resp.data;
        }
      },error:(err)=>{
        Swal.fire("Error","No fue posible obtener la información","error");
      }
    })
  }

  SetStatusColor(Status:String):String{
    let BGColor;
    switch(Status){
      case "Pending":
        BGColor='orange'
        break;
      case "Invoiced":
        BGColor='lightblue'
        break;
      case "Received":
        BGColor='rgb(230,15,130)'
        break;
      case "Packing":
        BGColor='mediumpurple'
        break;
      case "Inspected":
        BGColor='royalblue'
        break;
      case "Closed":
        BGColor='tomato'
        break;
      case "Shipped":
        BGColor='green'
        break;
      default:
        BGColor='orange'
        break;
    }

    return BGColor;

  }

  SetStatusText(Status:String):String{
    let Text;
    switch(Status){
      case "Pending":
        Text='Pendiente'
        break;
      case "Invoiced":
        Text='Facturado'
        break;
      case "Received":
        Text='Recibido'
        break;
      case "Packing":
        Text='Empacado'
        break;
      case "Inspected":
        Text='Inspeccionado'
        break;
      case "Closed":
        Text='Cerrado'
        break;
      case "Shipped":
        Text='Enviado'
        break;
      default:
        Text='Pendiente'
        break;
    }

    return Text;
  }

  FocusInput(RANInput:HTMLInputElement){
    RANInput.focus();
    return;
  }

  ShipmentPlanPackingValidation(RANInput:HTMLInputElement){
    let RAN1_UPM, RAN1_SANS, RAN1, ExistRANInDay=false;

    RAN1_UPM = this.PackingRAN1.toUpperCase().slice(1,8);
    RAN1_SANS = this.PackingRAN1.toUpperCase().slice(0,7);

    if(this.PackingRAN1[0].toUpperCase() === "S"){
      RAN1 = RAN1_UPM;
    }else{
      RAN1 = RAN1_SANS;
    }
    
    this.PackingRAN1 = "";

    for(let i=0;i<this.ShipmentPlanDetailByDay.length;i++){
      if(RAN1 === this.ShipmentPlanDetailByDay[i].RAN){
        ExistRANInDay = true;
        if(this.ShipmentPlanDetailByDay[i].Status === "Received"){
          this.ShipmentPlanDetailByDay[i].Status = "Packing";
          this.busqueda = RAN1;
          this.ShipmentsPlanService.PackingShipmentPlan(this.ShipmentPlanDetailByDay[i],this.Token).subscribe({
            next:(resp)=>{
              console.log("Ran: ",this.ShipmentPlanDetailByDay[i].RAN," was Status update to Packing");
            },error:(err)=>{
              Swal.fire("Error","Algo impide la actualización de la información","error");
            }
          })
          break;
        }else{
          Swal.fire({
            title: "Advertencia",
            text: "El RAN ingresado no se ha recibido, valide el material y su estatus",
            icon: "warning",
            allowOutsideClick: false,
            showCancelButton: true,
            cancelButtonText: "OK",
            cancelButtonColor: "#DC3545",
            showConfirmButton: false,
          });
          break;
        }
      }
    }

    if(!ExistRANInDay){
      Swal.fire({
        title: "Advertencia",
        text: "El RAN ingresado no pertenece a este día de embarque, valide el material",
        icon: "warning",
        allowOutsideClick: false,
        showCancelButton: true,
        cancelButtonText: "OK",
        cancelButtonColor: "#DC3545",
        showConfirmButton: false,
      });
      ExistRANInDay = false;
    }

    this.FocusInput(RANInput);
  }

  PackingButton(){

  }

  ShipmentPlanInspectionValidation(RANInput:HTMLInputElement){
    let RAN1_UPM, RAN1_SANS,RAN2_UPM, RAN2_SANS, RAN1, RAN2, ExistRANInDay=false;

    RAN1_UPM = this.InspectionRAN1.toUpperCase().slice(1,8);
    RAN1_SANS = this.InspectionRAN1.toUpperCase().slice(0,7);

    RAN2_UPM = this.InspectionRAN2.toUpperCase().slice(1,8);
    RAN2_SANS = this.InspectionRAN2.toUpperCase().slice(0,7);

    if(this.InspectionRAN1[0].toUpperCase() === "S"){
      RAN1 = RAN1_UPM;
    }else{
      RAN1 = RAN1_SANS;
    }

    if(this.InspectionRAN2[0].toUpperCase() === "S"){
      RAN2 = RAN2_UPM;
    }else{
      RAN2 = RAN2_SANS;
    }
    
    this.InspectionRAN1 = "";
    this.InspectionRAN2 = "";

    if(RAN1 === RAN2){
      for(let i=0;i<this.ShipmentPlanDetailByDay.length;i++){
        if(RAN1 === this.ShipmentPlanDetailByDay[i].RAN){
          ExistRANInDay = true;
          if(this.ShipmentPlanDetailByDay[i].Status === "Packing"){
            this.ShipmentPlanDetailByDay[i].Status = "Inspected";
            this.busqueda = RAN1;
            this.ShipmentsPlanService.InspectionShipmentPlan(this.ShipmentPlanDetailByDay[i],this.Token).subscribe({
              next:(resp)=>{
                console.log("Ran: ",this.ShipmentPlanDetailByDay[i].RAN," was Status update to Inspected");
              },error:(err)=>{
                Swal.fire("Error","Algo impide la actualización de la información","error");
              }
            })
            break;
          }else{
            Swal.fire({
              title: "Advertencia",
              text: "El RAN ingresado no se ha empacado, valide el material y su estatus",
              icon: "warning",
              allowOutsideClick: false,
              showCancelButton: true,
              cancelButtonText: "OK",
              cancelButtonColor: "#DC3545",
              showConfirmButton: false,
            });
            break;
          }
        }
      }

      if(!ExistRANInDay){
        Swal.fire({
          title: "Advertencia",
          text: "El RAN ingresado no pertenece a este día de embarque, valide el material",
          icon: "warning",
          allowOutsideClick: false,
          showCancelButton: true,
          cancelButtonText: "OK",
          cancelButtonColor: "#DC3545",
          showConfirmButton: false,
        });

        ExistRANInDay = false;
      }
    }else{
      Swal.fire({
        title: "Error",
        text: "Se ingresaron dos RANES distintos "+`(${RAN1} y ${RAN2})`+", verifique que las etiquetas esten correctamente colocadas. Se notifica a su jefe inmediato",
        icon: "error",
        allowOutsideClick: false,
        showCancelButton: false,
        confirmButtonText: "OK",
        confirmButtonColor: "#DC3545",
        showConfirmButton: true,
      }).then((result)=>{
        if(result.isConfirmed){
          this.ShipmentsPlanService.ShipmentPlanErrorNotification(this.User,this.Token).subscribe({
            next:(resp)=>{
              console.log("Mail was sended");
            },error:(err)=>{
              console.log(err);
            }
          });
        }
      });
    }

    this.FocusInput(RANInput);
  }

  InspectionButton(){

  }

  ShipmentPlanClosedValidation(RANInput:HTMLInputElement){
    let RAN1_UPM, RAN1_SANS,RAN2_UPM, RAN2_SANS, RAN1, RAN2, ExistRANInDay=false;

    RAN1_UPM = this.ClosedRAN1.toUpperCase().slice(1,8);
    RAN1_SANS = this.ClosedRAN1.toUpperCase().slice(0,7);

    RAN2_UPM = this.ClosedRAN2.toUpperCase().slice(1,8);
    RAN2_SANS = this.ClosedRAN2.toUpperCase().slice(0,7);

    if(this.ClosedRAN1[0].toUpperCase() === "S"){
      RAN1 = RAN1_UPM;
    }else{
      RAN1 = RAN1_SANS;
    }

    if(this.ClosedRAN2[0].toUpperCase() === "S"){
      RAN2 = RAN2_UPM;
    }else{
      RAN2 = RAN2_SANS;
    }
    
    this.ClosedRAN1 = "";
    this.ClosedRAN2 = "";

    if(RAN1 === RAN2){
      for(let i=0;i<this.ShipmentPlanDetailByDay.length;i++){
        if(RAN1 === this.ShipmentPlanDetailByDay[i].RAN){
          ExistRANInDay = true;
          if(this.ShipmentPlanDetailByDay[i].Status === "Inspected"){
            this.ShipmentPlanDetailByDay[i].Status = "Closed";
            this.busqueda = RAN1;
            this.ShipmentsPlanService.ClosedShipmentPlan(this.ShipmentPlanDetailByDay[i],this.Token).subscribe({
              next:(resp)=>{
                console.log("Ran: ",this.ShipmentPlanDetailByDay[i].RAN," was Status update to Closed");
              },error:(err)=>{
                Swal.fire("Error","Algo impide la actualización de la información","error");
              }
            })
            break;
          }else{
            Swal.fire({
              title: "Advertencia",
              text: "El RAN ingresado no se ha inspeccionado, valide el material y su estatus",
              icon: "warning",
              allowOutsideClick: false,
              showCancelButton: true,
              cancelButtonText: "OK",
              cancelButtonColor: "#DC3545",
              showConfirmButton: false,
            });
            break;
          }
        }
      }

      if(!ExistRANInDay){
        Swal.fire({
          title: "Advertencia",
          text: "El RAN ingresado no pertenece a este día de embarque, valide el material",
          icon: "warning",
          allowOutsideClick: false,
          showCancelButton: true,
          cancelButtonText: "OK",
          cancelButtonColor: "#DC3545",
          showConfirmButton: false,
        });

        ExistRANInDay = false;
      }
    }else{
      Swal.fire({
        title: "Error",
        text: "Se ingresaron dos RANES distintos "+`(${RAN1} y ${RAN2})`+", verifique que las etiquetas esten correctamente colocadas. Se notifica a su jefe inmediato",
        icon: "error",
        allowOutsideClick: false,
        showCancelButton: false,
        confirmButtonText: "OK",
        confirmButtonColor: "#DC3545",
        showConfirmButton: true,
      }).then((result)=>{
        if(result.isConfirmed){
          this.ShipmentsPlanService.ShipmentPlanErrorNotification(this.User,this.Token).subscribe({
            next:(resp)=>{
              console.log("Mail was sended");
            },error:(err)=>{
              console.log(err);
            }
          });
        }
      });
    }

    this.FocusInput(RANInput);
  }

  ClosedButton(){

  }

  ShipmentPlanShippedValidation(RANInput:HTMLInputElement){
    let RAN1_UPM, RAN1_SANS,RAN2_UPM, RAN2_SANS, RAN1, RAN2, ExistRANInDay=false;

    RAN1_UPM = this.ShippedRAN1.toUpperCase().slice(1,8);
    RAN1_SANS = this.ShippedRAN1.toUpperCase().slice(0,7);

    RAN2_UPM = this.ShippedRAN2.toUpperCase().slice(1,8);
    RAN2_SANS = this.ShippedRAN2.toUpperCase().slice(0,7);

    if(this.ShippedRAN1[0].toUpperCase() === "S"){
      RAN1 = RAN1_UPM;
    }else{
      RAN1 = RAN1_SANS;
    }

    if(this.ShippedRAN2[0].toUpperCase() === "S"){
      RAN2 = RAN2_UPM;
    }else{
      RAN2 = RAN2_SANS;
    }
    
    this.ShippedRAN1 = "";
    this.ShippedRAN2 = "";

    if(RAN1 === RAN2){
      for(let i=0;i<this.ShipmentPlanDetailByDay.length;i++){
        if(RAN1 === this.ShipmentPlanDetailByDay[i].RAN){
          ExistRANInDay = true;
          if(this.ShipmentPlanDetailByDay[i].Status === "Closed"){
            this.ShipmentPlanDetailByDay[i].Status = "Shipped";
            this.ShipmentPlanDetailByDay[i].DeliveryDate = moment().format("YYYY-MM-DD");
            this.busqueda = RAN1;

            this.ShipmentsPlanService.ShippedShipmentPlan(this.ShipmentPlanDetailByDay[i],this.Token).subscribe({
              next:(resp)=>{
                console.log("Ran: ",this.ShipmentPlanDetailByDay[i].RAN," was Status update to Shipped");
              },error:(err)=>{
                Swal.fire("Error","Algo impide la actualización de la información","error");
              }
            })
            break;
          }else{
            Swal.fire({
              title: "Advertencia",
              text: "El RAN ingresado no se ha cerrado, valide el material y su estatus",
              icon: "warning",
              allowOutsideClick: false,
              showCancelButton: true,
              cancelButtonText: "OK",
              cancelButtonColor: "#DC3545",
              showConfirmButton: false,
            });
            break;
          }
        }
      }

      if(!ExistRANInDay){
        Swal.fire({
          title: "Advertencia",
          text: "El RAN ingresado no pertenece a este día de embarque, valide el material",
          icon: "warning",
          allowOutsideClick: false,
          showCancelButton: true,
          cancelButtonText: "OK",
          cancelButtonColor: "#DC3545",
          showConfirmButton: false,
        });

        ExistRANInDay = false;
      }
    }else{
      Swal.fire({
        title: "Error",
        text: "Se ingresaron dos RANES distintos "+`(${RAN1} y ${RAN2})`+", verifique que las etiquetas esten correctamente colocadas. Se notifica a su jefe inmediato",
        icon: "error",
        allowOutsideClick: false,
        showCancelButton: false,
        confirmButtonText: "OK",
        confirmButtonColor: "#DC3545",
        showConfirmButton: true,
      }).then((result)=>{
        if(result.isConfirmed){
          this.ShipmentsPlanService.ShipmentPlanErrorNotification(this.User,this.Token).subscribe({
            next:(resp)=>{
              console.log("Mail was sended");
              sessionStorage.clear();
              localStorage.clear();
              this.router.navigate(["/Login/LogIn"]);
            },error:(err)=>{
              console.log(err);
            }
          });
        }
      });
    }

    this.FocusInput(RANInput);
  }

  ShippedButton(){
    console.log("Salidas: ",this.Outbounds);
    let ShippedCounter:number=0;

    this.ShipmentPlanDetailByDay.forEach((element, index)=>{
      if(element.Status === "Shipped"){
        
        ShippedCounter++;

        this.Outbounds.push({
          OutboundDate: element.DeliveryDate,
          OutboundFolio: this.OutboundFolio,
          OutboundName:element.ShipmentPlanName,
          ShipmentPlanFolio:element.ShipmentPlanFolio,
          RelatedInventory:element.RelatedInventory,
          OutboundComment:"N/A",
          Container: "N/A",
          PalletFolio: "N/A",
          Location: "Shipped",
          ItemCode: element.ItemCode,
          ItemCategorty:"",
          ItemComment:"N/A",
          SKU: element.SKU,
          EAN: element.EAN,
          RAN: element.RAN,
          PartNumber: element.PartNumber,
          Equivalent: element.Equivalent,
          UnitOfMeasurement:element.UnitOfMeasurement,
          Description: element.Description,
          SNP: element.SNP,
          PalletNumber: index+1,
          UserPalletNumber: String(index+1),
          Invoice: element.Invoice,
          Lot: "N/A",
          PackingList: "N/A",
          SerialNumber: "N/A",
          Origin: "UNIPRES",
          Destination: "ILN",
          Weight:0,
          WeightUnit: "N/A",
          TareWeight:0,
          ExpirationDate:"N/A",
          ManufatureDate:"N/A",
          PurchaseOrder:"N/A",
          CustomerPO:"N/A",
          Status:"ACTIVE",
          BoxesQuantity:0,
          PartsQuantity:element.SNP,
          TotalQuantity:1,
          CustomerReference:"",
          Warehouse:this.Warehouse,
          Customer:"UNIPRES",
          UserEmployee_ID:this.User.Employee_ID,
          RegistrationDateAndTime:moment().subtract({hours:6}).format ("YYYY-MM-DDTHH:mm:ss.SSS"),
          IMMEX:false,
          JOB:"N/A",
          CDN:"N/A",
          Grade:"N/A",
          Load:"N/A",
          SlitWidth:0,
          SlitWidthUnit:"N/A",
          UnitType:"",
          ContainerPlates:"",
          TruckPlates:"",
          CarrierLine:"",
          OperatorName:"",
          Type:1
        });
      }
    });

    console.log("Shipped Counter: ",ShippedCounter,", Total Amount of RAN: ",this.ShipmentPlanDetailByDay.length);
    console.log("Salidas: ",this.Outbounds);

    if(this.ShipmentPlanDetailByDay.length === ShippedCounter){
      this.ShipmentsPlanService.SendShipmentPlan(this.Customer.ShortName,this.ShipmentPlanDetailByDay[0].ShipmentPlanFolio,this.ShipmentPlanDetailByDay[0].ScheduledDeliveryDate,this.Token).subscribe({
        next:(resp)=>{
          console.log("Shipment Plan Status Updated");
        },error:(err)=>{
          console.log(err);
        }
      })
    }

    this.OutboundsService.CreateNewOutbounds(this.Outbounds,this.Token).subscribe({
      next:(resp)=> {
        Swal.fire("Notificación","Se crearon los registros de salida para el material enviado","success");
        this.Outbounds=[];
      },error:(err)=>{
        Swal.fire("Error","Algo impide crear los registros de salida","error");
      }
    })
  }
}
