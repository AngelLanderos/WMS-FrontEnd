import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { RequirementService } from '../Services/requirement.service.js';
import {
  Requirement,
  RequirementPickingList,
} from '../Interfaces/requirement.js';
import { ConversionService } from '../../shared/Services/conversion.service.js';
import { PDFMakeService } from '../../shared/Services/pdfmake.service.js';
import { Picking } from '../../picking/Interfaces/picking.js';
import moment from 'moment';
import { User } from '../../shared/Interfaces/user.js';
import { PickingService } from '../../picking/Services/picking.service.js';

@Component({
  selector: 'app-requirement-detail',
  standalone: false,
  templateUrl: './requirement-detail.component.html',
  styleUrl: './requirement-detail.component.css',
})
export class RequirementDetailComponent implements OnInit {
  private CustomersService = inject(CustomerService);
  private RequirementsService = inject(RequirementService);
  private PickingsService = inject(PickingService);
  private ConversionsService = inject(ConversionService);
  private PDFMake = inject(PDFMakeService);

  private router = inject(Router);

  busqueda: any;
  pages: number = 1;
  itemsPerPage: number = 15;

  Token: String = '';
  Warehouse: String = '';
  CustomerID: String = '';
  Customer: Customer = {
    _id: '',
    ShortName: '',
    FullName: '',
    Warehouses: [],
    LabelType: 0,
    PickingListType: 0,
    Status: false,
    Type: '',
  };

  User: User = {
    Employee_ID: 0,
    Password: '',
    Name: '',
    LastName: '',
    SecondLastName: '',
    Position: '',
    Role: 0,
    Boss: '',
    Type: '',
    InUse: false,
    Status: '',
    Mail: '',
    Department: '',
    Area: '',
    SelectedWarehouse: '',
  };

  RequirementFolio: String = '';
  RequirementName: String = '';

  RequirementDetails: Requirement[] = [];
  NewPickings: Picking[] = [];

  PickingFolio: String = '';

  ngOnInit(): void {
    let AuxToken = sessionStorage.getItem('JWT');
    this.Token = AuxToken ? AuxToken : '';

    let AuxUser = sessionStorage.getItem('User');
    this.User = AuxUser ? JSON.parse(AuxUser) : '';

    let AuxCustomerID = sessionStorage.getItem('Customer');
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem('Warehouse');
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    let AuxRequirementFolio = sessionStorage.getItem('RequirementFolio');
    this.RequirementFolio = AuxRequirementFolio ? AuxRequirementFolio : '';

    this.GetOneCustomer();
  }

  GoBack() {
    sessionStorage.removeItem('RequirementFolio');
    this.router.navigate(['Requirement/RequirementList']);
  }

  GetOneCustomer() {
    this.CustomersService.GetOneCustomer(this.CustomerID, this.Token).subscribe(
      {
        next: (resp) => {
          this.Customer = resp.data;
          if (this.Customer.ShortName === 'MOLITEC') {
            this.PickingFolio =
              'P' +
              moment().format('YYMMDDhhmmss') +
              this.Customer.ShortName.slice(0, 4);
          } else {
            this.PickingFolio =
              'P' +
              moment().format('YYMMDDhhmmss') +
              this.Customer.ShortName.slice(0, 3);
          }
          this.GetRequirementDetils();
        },
        error: (err) => {
          Swal.fire(
            'Error',
            'No fue posible obtener los registros del Cliente',
            'error',
          );
        },
      },
    );
  }

  GetRequirementDetils() {
    let Filter = {
      Warehouse: this.Warehouse,
      Customer: this.Customer.ShortName,
      RequirementFolio: this.RequirementFolio,
      Status: 'Active',
    };

    this.RequirementsService.GetRequirementDetails(
      Filter,
      this.Token,
    ).subscribe({
      next: (resp) => {
        if (resp === null) {
          Swal.fire(
            'Notificación',
            'No hay resusltado para la información solicitada',
            'warning',
          );
        } else {
          this.RequirementDetails = resp.data;
          this.RequirementName = this.RequirementDetails[0].RequirementName;
        }
      },
      error: (err) => {
        Swal.fire(
          'Error',
          'Algo impide obtener la información del requerimiento',
          'error',
        );
      },
    });
  }

  GetBoxes(Item: Requirement): Number {
    return this.ConversionsService.GetBoxes(Item);
  }

  GetParts(Item: Requirement): Number {
    return this.ConversionsService.GetParts(Item);
  }

  //TODO
  PrintPickingList() {
    let TodayWithTime = new Date(Date.now());
    let TodayWithoutTiem = new Date(TodayWithTime.setHours(0, 0, 0, 0));
    let PickingType: number = 0;

    this.RequirementDetails.forEach((element) => {
      if (element.Location !== 'No Stock') {
        this.NewPickings.push({
          PickingFolio: this.PickingFolio,
          RequirementFolio: this.RequirementFolio,
          PickingName: element.RequirementName,
          PickingDate: TodayWithoutTiem,
          RelatedInventory: element.RelatedInventory,
          DeliveryDate: element.DeliveryDate,
          Container: element.Container,
          ItemCode: element.ItemCode,
          ItemCategory: element.ItemCategory,
          Location: element.Location,
          Warehouse: element.Warehouse,
          Customer: element.Customer,
          Status: 'Active',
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
          ManufatureDate: element.ManufatureDate,
          Weight: element.Weight,
          WeightUnit: element.WeightUnit,
          PurchaseOrder: element.PurchaseOrder,
          CustomerPO: element.CustomerPO,
          RequiredQuantity: element.RequiredQuantity,
          PickedQuantity: 0,
          CustomerReference: element.CustomerReference,
          PalletFolioOrigin: element.PalletFolio,
          PalletFolioDestination: '',
          PalletNumberOrigin: element.PalletNumber,
          PalletNumberDestination: 0,
          UserPalletNumberOrigin: element.UserPalletNumber,
          UserPalletNumberDestination: '',
          JOB: element.JOB,
          CDN: element.CDN,
          Grade: element.Grade,
          Load: element.Load,
          SlitWidth: element.SlitWidth,
          SlitWidthUnit: element.SlitWidthUnit,
          UserEmployee_ID: this.User.Employee_ID,
          UnitOfMeasurement: element.UnitOfMeasurement,
        });
      }
    });

    // this.PDFMake.SetPickingList(this.RequirementDetails);
    // this.PDFMake.setSizeAndMarginsAndOrientationArray('LETTER',[20,20,20,30],'landscape',this.Customer.ShortName,(this.Customer.ShortName === "RABBIT" ? 8 : 11),false);
    // this.PDFMake.clearLabel();

    switch (this.Customer.PickingListType) {
      case 1:
        PickingType = 8;
        break;
      case 2:
        PickingType = 11;
        break;
      case 3:
        PickingType = 12;
        break;
      case 5:
        PickingType = 13;
        break;
      case 6:
        PickingType = 14;
        break;
      default:
      case 4:
        PickingType = 0;
        break;
    }

    console.log('Picking Type: ', PickingType);
    console.log('Picking Type: ', PickingType);

    this.PickingsService.CreateNewPickings(
      this.NewPickings,
      this.RequirementFolio,
      this.Token,
    ).subscribe({
      next: (resp) => {
        Swal.fire(
          'Notificación',
          'Se creo correctamente el registro de Picking List',
          'success',
        );
        this.PDFMake.SetPickingList(this.RequirementDetails);
        this.PDFMake.setSizeAndMarginsAndOrientationArray(
          'LETTER',
          [20, 20, 20, 30],
          'landscape',
          this.Customer.ShortName,
          PickingType,
          false,
        );
        this.PDFMake.clearLabel();
      },
      error: (err) => {
        Swal.fire(
          'Error',
          'Algo impide crear el registro de Picking List',
          'error',
        );
      },
    });
  }

  UndoRequirement() {
    this.RequirementsService.UndoRequirements(
      this.RequirementFolio,
      this.Token,
    ).subscribe({
      next: (resp) => {
        Swal.fire('Notificación', 'El Requerimiento se ha desecho', 'info');
      },
      error: (err) => {},
    });
  }
}
