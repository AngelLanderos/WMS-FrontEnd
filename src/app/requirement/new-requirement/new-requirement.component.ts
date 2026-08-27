import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Customer } from '../../customer/Interfaces/customer.js';
import { CustomerService } from '../../customer/Services/customer.service.js';
import Swal from 'sweetalert2';
import moment from 'moment';
import {
  ConsolidatedInventory,
  Inventory,
} from '../../Inventory/Interfaces/inventory.js';
import { InventoryService } from '../../Inventory/Services/inventory.service.js';
import { FileService } from '../../shared/Services/file.service.js';
import { Requirement } from '../Interfaces/requirement.js';
import { OneCustomerResponse } from '../../shared/Interfaces/general-response';
import { RequirementService } from '../Services/requirement.service.js';
import { ConversionService } from '../../shared/Services/conversion.service.js';
import { User } from '../../shared/Interfaces/user.js';

@Component({
  selector: 'app-new-requirement',
  standalone: false,
  templateUrl: './new-requirement.component.html',
  styleUrl: './new-requirement.component.css',
})
export class NewRequirementComponent implements OnInit {
  private CustomersService = inject(CustomerService);
  private InventorysService = inject(InventoryService);
  private FilesService = inject(FileService);
  private RequirementsService = inject(RequirementService);
  private ConversionsService = inject(ConversionService);

  private router = inject(Router);

  Inventorybusqueda: any;
  Requirementbusqueda: any;
  pages: number[] = [1, 1, 1];
  itemsPerPage: number = 15;

  MyFile: File = new File([''], 'file');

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
  RequiredQuantity: number = 0;
  RequirementName: String = '';
  RequirementNameAux: String = '';
  RequirementNumber: number = 1;
  DeliveryDate: String = '';
  DeliveryDateValidationBand: boolean = false;

  Requirements: Requirement[] = [];

  Inventory: Inventory[] = [];
  PickInventory: Inventory[] = [];
  OneInventoryItem: Inventory = {
    _id: '',
    InboundDate: '',
    Container: '',
    PalletFolio: '',
    PalletNumber: 0,
    UserPalletNumber: '',
    TareWeight: 0,
    ItemCode: 0,
    ItemCategory: '',
    SKU: 0,
    EAN: '',
    RAN: '',
    PartNumber: '',
    Equivalent: '',
    Description: '',
    SNP: 0,
    Invoice: '',
    Lot: '',
    PackingList: '',
    SerialNumber: '',
    Origin: '',
    Destination: '',
    InitWeight: 0,
    InitWeightUnit: '',
    FinalWeight: 0,
    FinalWeightUnit: '',
    ExpirationDate: new Date(),
    ManufatureDate: new Date(),
    ExpirationDateAlert: new Date(),
    ItemBlockingByExpiration: new Date(),
    PurchaseOrder: '',
    Stock: 0,
    Warehouse: '',
    Customer: '',
    Location: '',
    IMMEX: false,
    IMMEXValidity: new Date(),
    JOB: '',
    CDN: '',
    Status: '',
    UnitOfMeasurement: '',
    Grade: '',
    Load: '',
    SlitWidth: 0,
    SlitWidthUnit: '',
    Type: 0,
  };
  OneConsolidatedInventoryItem: ConsolidatedInventory = {
    _id: {
      ItemCode: 0,
      ItemCategory: '',
      SKU: 0,
      EAN: '',
      PartNumber: '',
      Equivalent: '',
      Description: '',
      UnitOfMeasurement: '',
      IMMEX: false,
      ExpirationDate: new Date(),
      Warehouse: '',
      Customer: '',
      Type: 0,
    },
    TotalStock: 0,
    Content: [{ id: '', ItemStock: 0 }],
  };

  InventoryToUpdate: [{ ID: String; Qty: Number }] = [{ ID: '', Qty: 0 }];

  Today: string = '';

  SeeRequirment: Boolean = false;
  ButtonText: String = 'Consultar Requerimiento';

  RequirementPO: String = '';
  RequirementDestination: String = '';
  RequirementType: Boolean = false;

  InventoryBand: Boolean = false;
  ConsolidatedInventoryBand: Boolean = false;
  RequirementBand: Boolean = true;

  ConsolidatedInventory: ConsolidatedInventory[] = [];

  ngOnInit(): void {
    console.log(this.ConversionsService.PadWithZeros(1, 3));
    this.Today = moment().format('yyyy-MM-DD');
    this.DeliveryDate = this.Today;

    let AuxToken = sessionStorage.getItem('JWT');
    this.Token = AuxToken ? AuxToken : '';

    let AuxUser = sessionStorage.getItem('User');
    this.User = AuxUser ? JSON.parse(AuxUser) : '';

    let AuxCustomerID = sessionStorage.getItem('Customer');
    this.CustomerID = AuxCustomerID ? AuxCustomerID : '';

    let AuxWarehouse = sessionStorage.getItem('Warehouse');
    this.Warehouse = AuxWarehouse ? AuxWarehouse : '';

    this.GetOneCustomer();
  }

  GoBack() {
    this.router.navigate(['Requirement/RequirementList']);
  }

  GetOneCustomer() {
    this.CustomersService.GetOneCustomer(this.CustomerID, this.Token).subscribe(
      {
        next: (resp) => {
          this.Customer = resp.data;
          this.RequirementsService.GetLargestRequirementNumberByDay(
            this.Customer.ShortName,
            this.Today,
            this.Token,
          ).subscribe({
            next: (resp) => {
              this.RequirementNumber = resp.data;
              if (this.Customer.ShortName === 'MOLITEC') {
                this.RequirementFolio =
                  'R' +
                  moment().format('YYMMDDhhmmss') +
                  this.Customer.ShortName.slice(0, 4);
                this.RequirementNameAux =
                  this.Customer.ShortName.slice(0, 4) +
                  '-' +
                  moment().format('DDMMYY') +
                  '-' +
                  this.RequirementNumber;
              } else {
                this.RequirementFolio =
                  'R' +
                  moment().format('YYMMDDhhmmss') +
                  this.Customer.ShortName.slice(0, 3);
                this.RequirementNameAux =
                  this.Customer.ShortName.slice(0, 3) +
                  '-' +
                  moment().format('DDMMYY') +
                  '-' +
                  this.RequirementNumber;
              }
              if (
                this.Customer.ShortName === 'RABBIT' ||
                this.Customer.ShortName === 'ITOCHU'
              ) {
                this.InventoryBand = true;
                this.ConsolidatedInventoryBand = false;
                this.GetConsolidatedInventory();
              } else {
                this.InventoryBand = false;
                this.ConsolidatedInventoryBand = true;
                this.GetInventoryByCustomer();
              }
            },
            error: (err) => {},
          });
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

  GetInventoryByCustomer() {
    this.InventorysService.GetInventoryByCustomer(
      this.Customer.ShortName,
      this.Warehouse,
      this.Token,
    ).subscribe({
      next: (resp) => {
        if (resp !== null) {
          this.Inventory = resp.data;
          console.log('Inventario: ', this.Inventory);
        } else {
          Swal.fire(
            'Advertencia',
            'El cliente no cuenta con inventario disponible',
            'warning',
          );
        }
      },
      error: (err) => {
        Swal.fire('Error', 'No fue posible obtener el inventario', 'error');
      },
    });
  }

  GetConsolidatedInventory() {
    this.InventorysService.GetConsolidatedInventory(
      this.Customer.ShortName,
      this.Token,
    ).subscribe({
      next: (resp) => {
        if (resp !== null) {
          this.ConsolidatedInventory = resp.data;
        } else {
          Swal.fire(
            'Advertencia',
            'El cliente no cuenta con inventario disponible',
            'warning',
          );
        }
      },
      error: (err) => {
        Swal.fire('Error', 'No fue posible obtener el inventario', 'error');
      },
    });
  }

  SelecteOneInventory(InventoryItem: Inventory) {
    console.log('Un Inventario: ', InventoryItem.UserPalletNumber);
    this.OneInventoryItem = InventoryItem;
    if (this.OneInventoryItem.Stock === 1) {
      this.RequiredQuantity = 1;
    }
  }

  SelecteAConsolidatedInventory(InventoryItem: ConsolidatedInventory) {
    this.OneConsolidatedInventoryItem = InventoryItem;
    if (this.OneConsolidatedInventoryItem.TotalStock === 1) {
      this.RequiredQuantity = 1;
    }
  }

  ChangeView() {
    if (this.RequirementBand) {
      this.RequirementBand = false;
      this.InventoryBand = true;
      this.ConsolidatedInventoryBand = true;
      this.ButtonText = 'Consultar Inventario';
    } else {
      this.RequirementBand = true;
      if (
        this.Customer.ShortName === 'RABBIT' ||
        this.Customer.ShortName === 'ITOCHU'
      ) {
        this.InventoryBand = true;
        this.ConsolidatedInventoryBand = false;
      } else {
        this.InventoryBand = false;
        this.ConsolidatedInventoryBand = true;
      }
      this.ButtonText = 'Consultar Requerimiento';
    }
  }

  DeleteFromRequirementList(RequirementItem: Requirement) {
    console.log('Requirement Pallet: ', RequirementItem.UserPalletNumber);
    if (this.Customer.ShortName === 'HOVO') {
      let PalletRequeirementItems = this.Requirements.filter(
        (Item) => Item.UserPalletNumber === RequirementItem.UserPalletNumber,
      );
      PalletRequeirementItems.forEach((element) => {
        let ItemToRemoveIndex = this.Requirements.findIndex(
          (ele) =>
            ele.UserPalletNumber === element.UserPalletNumber &&
            ele.SerialNumber === element.SerialNumber,
        );
        console.log('Requirement Item:', this.Requirements[ItemToRemoveIndex]);
        let IventoryItemToRemoveIndex = this.Inventory.findIndex(
          (Item) =>
            Item._id === this.Requirements[ItemToRemoveIndex].CustomerReference,
        );
        console.log('Inventory Item:', IventoryItemToRemoveIndex);
        this.Inventory[IventoryItemToRemoveIndex].Stock +=
          this.Requirements[ItemToRemoveIndex].RequiredQuantity.valueOf();
        let aux = this.Requirements.splice(ItemToRemoveIndex, 1); //Yes, the JavaScript Array.prototype.splice() method mutates the original array. It changes the array in place by removing, replacing, or adding elements
      });

      if (this.Requirements.length < 1) {
        this.SeeRequirment = false;
      }
    } else {
      if (this.Requirements.length > 1) {
        let ItemToRemoveIndex = this.Requirements.indexOf(RequirementItem);
        let aux = this.Requirements.splice(ItemToRemoveIndex, 1);
        // this.Requirements = aux;
      } else {
        this.Requirements.pop();
        this.SeeRequirment = false;
      }

      for (let i = 0; i < this.Inventory.length; i++) {
        if (this.Inventory[i]._id === RequirementItem.CustomerReference) {
          this.Inventory[i].Stock += RequirementItem.RequiredQuantity.valueOf();
          break;
        }
      }
    }
  }

  AddToRequirementListFromConsolidatedInventory() {
    let ExistReqBand = false,
      ExistPickBand = false,
      ReqIndex = 0,
      PickIndex = 0,
      Amount = 0;

    if (this.RequiredQuantity < 1) {
      Swal.fire(
        'Error',
        'No es posible cargar requerimeinto con cantidad cero',
        'error',
      );
      return;
    }

    this.InventorysService.GetInventoryById(
      this.OneConsolidatedInventoryItem.Content,
      this.Token,
    ).subscribe({
      next: (resp) => {
        this.Inventory = resp.data;
        for (let j = 0; j < this.Inventory.length; j++) {
          console.log('Required Quantity: ', this.RequiredQuantity);
          console.log(
            'Stock: ',
            this.Inventory[j].Stock,
            ', Mayor Igual que: ',
            this.Inventory[j].Stock >= this.RequiredQuantity,
          );
          console.log(
            'Stock: ',
            this.Inventory[j].Stock,
            ', Menor que: ',
            this.Inventory[j].Stock < this.RequiredQuantity,
          );
          for (let i = 0; i < this.Requirements.length; i++) {
            if (
              this.Requirements[i].SKU === this.Inventory[j].SKU &&
              this.Requirements[i].EAN === this.Inventory[j].EAN &&
              this.Requirements[i].PartNumber ===
                this.Inventory[j].PartNumber &&
              this.Requirements[i].PalletFolio ===
                this.Inventory[j].PalletFolio &&
              this.Requirements[i].SerialNumber ===
                this.Inventory[j].SerialNumber &&
              this.Requirements[i].Location === this.Inventory[j].Location &&
              this.Requirements[i].CustomerReference === this.Inventory[j]._id
            ) {
              ExistReqBand = true;
              ReqIndex = i;

              break;
            }
          }

          for (let i = 0; i < this.PickInventory.length; i++) {
            if (
              this.PickInventory[i].SKU === this.Inventory[j].SKU &&
              this.PickInventory[i].EAN === this.Inventory[j].EAN &&
              this.PickInventory[i].PartNumber ===
                this.Inventory[j].PartNumber &&
              this.PickInventory[i].PalletFolio ===
                this.Inventory[j].PalletFolio &&
              this.PickInventory[i].SerialNumber ===
                this.Inventory[j].SerialNumber &&
              this.PickInventory[i].Location === this.Inventory[j].Location &&
              this.PickInventory[i].ManufatureDate ===
                this.Inventory[j].ManufatureDate
            ) {
              ExistPickBand = true;
              PickIndex = i;

              break;
            }
          }

          if (this.Inventory[j].Stock >= this.RequiredQuantity) {
            this.Inventory[j].Stock -= this.RequiredQuantity;
            Amount = this.RequiredQuantity;
          } else if (this.Inventory[j].Stock < this.RequiredQuantity) {
            Amount = this.Inventory[j].Stock;
          }

          this.RequiredQuantity -= Amount;

          console.log('Amount: ', Amount);

          this.OneConsolidatedInventoryItem.Content[j].ItemStock -= Amount;
          this.OneConsolidatedInventoryItem.TotalStock -= Amount;

          if (ExistReqBand) {
            let QtyAux;
            QtyAux = this.Requirements[ReqIndex].RequiredQuantity.valueOf();
            QtyAux += Amount;
            this.Requirements[ReqIndex].RequiredQuantity = Number(QtyAux);
          } else {
            this.Requirements.push({
              RequirementFolio: this.RequirementFolio,
              RequirementName:
                this.RequirementName === ''
                  ? this.RequirementNameAux
                  : (this.Customer.ShortName === 'MOLITEC'
                      ? this.Customer.ShortName.slice(0, 4)
                      : this.Customer.ShortName.slice(0, 3)) +
                    '-' +
                    this.RequirementName,
              RequirementDate: this.Today,
              RequirementNumber: this.RequirementNumber,
              RelatedInventory: '',
              DeliveryDate: this.DeliveryDate,
              Container: this.Inventory[j].Container,
              UserPalletNumber: this.Inventory[j].UserPalletNumber,
              ItemCode: this.Inventory[j].ItemCode,
              ItemCategory: this.Inventory[j].ItemCategory,
              Location: this.Inventory[j].Location,
              Warehouse: this.Inventory[j].Warehouse,
              Customer: this.Customer.ShortName,
              Status: 'Active',
              SKU: this.Inventory[j].SKU,
              EAN: this.Inventory[j].EAN,
              RAN: this.Inventory[j].RAN,
              Description: this.Inventory[j].Description,
              PartNumber: this.Inventory[j].PartNumber,
              Equivalent: this.Inventory[j].Equivalent,
              SNP: this.Inventory[j].SNP,
              Invoice: this.Inventory[j].Invoice,
              Lot: this.Inventory[j].Lot,
              PackingList: this.Inventory[j].PackingList,
              SerialNumber: this.Inventory[j].SerialNumber,
              Origin: this.Inventory[j].Origin,
              Destination: this.Inventory[j].Destination,
              ExpirationDate: this.Inventory[j].ExpirationDate,
              ManufatureDate: this.Inventory[j].ManufatureDate,
              Weight: this.Inventory[j].FinalWeight,
              WeightUnit: this.Inventory[j].FinalWeightUnit,
              PurchaseOrder: this.Inventory[j].PurchaseOrder,
              RequiredQuantity: Amount,
              JOB: this.Inventory[j].JOB,
              CDN: this.Inventory[j].CDN,
              CustomerReference: this.Inventory[j]._id,
              PalletFolio: this.Inventory[j].PalletFolio,
              PalletNumber: this.Inventory[j].PalletNumber,
              UnitOfMeasurement: this.Inventory[j].UnitOfMeasurement,
              UserEmployee_ID: this.User.Employee_ID,
              Grade: this.Inventory[j].Grade,
              Load: this.Inventory[j].Load,
              SlitWidth: this.Inventory[j].SlitWidth,
              SlitWidthUnit: this.Inventory[j].SlitWidthUnit,
              CustomerPO: '',
            });
          }

          if (ExistPickBand) {
            let QtyAux;
            QtyAux = this.PickInventory[PickIndex].Stock.valueOf();
            QtyAux += Amount;
            this.PickInventory[PickIndex].Stock = Number(QtyAux);
          } else {
            this.PickInventory.push({
              _id: '',
              InboundDate: this.Inventory[j].InboundDate,
              Container: this.Inventory[j].Container,
              PalletFolio: this.Inventory[j].PalletFolio,
              PalletNumber: this.Inventory[j].PalletNumber,
              UserPalletNumber: this.Inventory[j].UserPalletNumber,
              ItemCode: this.Inventory[j].ItemCode,
              ItemCategory: this.Inventory[j].ItemCategory,
              SKU: this.Inventory[j].SKU,
              EAN: this.Inventory[j].EAN,
              RAN: 'N/A',
              PartNumber: this.Inventory[j].PartNumber,
              Equivalent: this.Inventory[j].Equivalent,
              Description: this.Inventory[j].Description,
              SNP: this.Inventory[j].SNP,
              Invoice: this.Inventory[j].Invoice,
              Lot: this.Inventory[j].Lot,
              PackingList: this.Inventory[j].PackingList,
              SerialNumber: this.Inventory[j].SerialNumber,
              Origin: this.Inventory[j].Origin,
              Destination: this.Inventory[j].Destination,
              InitWeight: this.Inventory[j].InitWeight,
              InitWeightUnit: this.Inventory[j].InitWeightUnit,
              FinalWeight: this.Inventory[j].FinalWeight,
              FinalWeightUnit: this.OneInventoryItem.FinalWeightUnit,
              TareWeight: this.Inventory[j].TareWeight,
              ExpirationDate: this.Inventory[j].ExpirationDate,
              ManufatureDate: this.Inventory[j].ManufatureDate,
              ExpirationDateAlert: this.Inventory[j].ExpirationDateAlert,
              ItemBlockingByExpiration:
                this.Inventory[j].ItemBlockingByExpiration,
              PurchaseOrder: this.Inventory[j].PurchaseOrder,
              Stock: Amount,
              Warehouse: this.Warehouse,
              Customer: this.Customer.ShortName,
              Location: 'Reserved',
              IMMEX: this.Inventory[j].IMMEX,
              IMMEXValidity: this.Inventory[j].IMMEXValidity,
              JOB: this.Inventory[j].JOB,
              CDN: this.Inventory[j].CDN,
              Status: 'Required',
              UnitOfMeasurement: this.Inventory[j].UnitOfMeasurement,
              Grade: this.Inventory[j].Grade,
              Load: this.Inventory[j].Load,
              SlitWidth: this.Inventory[j].SlitWidth,
              SlitWidthUnit: this.Inventory[j].SlitWidthUnit,
              Type: this.Inventory[j].Type,
            });
          }

          if (this.RequiredQuantity === 0) {
            break;
          }
        }
        this.RequiredQuantity = 0;
      },
      error: (err) => {
        Swal.fire(
          'Error',
          'Algo impide obtener los registros de inventrio relacionados a este Item',
          'error',
        );
      },
    });

    console.log('Requirements: ', this.Requirements);
    // this.RequiredQuantity = 0;
  }

  AddToRequirementList(InventoryId: String) {
    let ExistReqBand = false,
      ExistPickBand = false,
      ReqIndex = 0,
      PickIndex = 0;

    if (this.RequiredQuantity < 1) {
      Swal.fire(
        'Error',
        'No es posible cargar requerimeinto con cantidad cero',
        'error',
      );
      return;
    }

    let InventroyItem = this.Inventory.filter(
      (element) => element._id === InventoryId,
    );
    if (InventroyItem[0].Stock < this.RequiredQuantity) {
      Swal.fire(
        'Error',
        'La cantidad solicitada es mayor al stock disponible',
        'error',
      );
      return;
    }

    if (this.Customer.ShortName === 'HOVO') {
      let PalletInventoryItems = this.Inventory.filter(
        (Item) =>
          Item.UserPalletNumber === this.OneInventoryItem.UserPalletNumber,
      );

      if (
        this.Requirements.some(
          (element) =>
            element.UserPalletNumber ===
            PalletInventoryItems[0].UserPalletNumber,
        )
      ) {
        Swal.fire(
          'Advertencia',
          'Esta pallet ya se ecuentra en el requerimiento',
          'warning',
        );
      } else {
        PalletInventoryItems.forEach((element) => {
          this.Requirements.push({
            RequirementFolio: this.RequirementFolio,
            RequirementName:
              this.RequirementName === ''
                ? this.RequirementNameAux
                : (this.Customer.ShortName === 'MOLITEC'
                    ? this.Customer.ShortName.slice(0, 4)
                    : this.Customer.ShortName.slice(0, 3)) +
                  '-' +
                  this.RequirementName,
            RequirementDate: this.Today,
            RequirementNumber: this.RequirementNumber,
            RelatedInventory: '',
            DeliveryDate: this.DeliveryDate,
            Container: element.Container,
            UserPalletNumber: element.UserPalletNumber,
            ItemCode: element.ItemCode,
            ItemCategory: element.ItemCategory,
            Location: element.Location,
            Warehouse: element.Warehouse,
            Customer: this.Customer.ShortName,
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
            Weight: element.FinalWeight,
            WeightUnit: element.FinalWeightUnit,
            PurchaseOrder: element.PurchaseOrder,
            RequiredQuantity: this.RequiredQuantity,
            JOB: element.JOB,
            CDN: element.CDN,
            CustomerReference: element._id,
            PalletFolio: element.PalletFolio,
            PalletNumber: element.PalletNumber,
            UnitOfMeasurement: element.UnitOfMeasurement,
            UserEmployee_ID: this.User.Employee_ID,
            Grade: element.Grade,
            Load: element.Load,
            SlitWidth: element.SlitWidth,
            SlitWidthUnit: element.SlitWidthUnit,
            CustomerPO: '',
          });

          this.PickInventory.push({
            _id: '',
            InboundDate: element.InboundDate,
            Container: element.Container,
            PalletFolio: element.PalletFolio,
            PalletNumber: element.PalletNumber,
            UserPalletNumber: element.UserPalletNumber,
            ItemCode: element.ItemCode,
            ItemCategory: element.ItemCategory,
            SKU: element.SKU,
            EAN: element.EAN,
            RAN: 'N/A',
            PartNumber: element.PartNumber,
            Equivalent: element.Equivalent,
            Description: element.Description,
            SNP: element.SNP,
            Invoice: element.Invoice,
            Lot: element.Lot,
            PackingList: element.PackingList,
            SerialNumber: element.SerialNumber,
            Origin: element.Origin,
            Destination: element.Destination,
            InitWeight: element.InitWeight,
            InitWeightUnit: element.InitWeightUnit,
            FinalWeight: element.FinalWeight,
            FinalWeightUnit: this.OneInventoryItem.FinalWeightUnit,
            TareWeight: element.TareWeight,
            ExpirationDate: element.ExpirationDate,
            ManufatureDate: element.ManufatureDate,
            ExpirationDateAlert: element.ExpirationDateAlert,
            ItemBlockingByExpiration: element.ItemBlockingByExpiration,
            PurchaseOrder: element.PurchaseOrder,
            Stock: this.RequiredQuantity,
            Warehouse: this.Warehouse,
            Customer: this.Customer.ShortName,
            Location: 'Reserved',
            IMMEX: element.IMMEX,
            IMMEXValidity: element.IMMEXValidity,
            JOB: element.JOB,
            CDN: element.CDN,
            Status: 'Required',
            UnitOfMeasurement: element.UnitOfMeasurement,
            Grade: element.Grade,
            Load: element.Load,
            SlitWidth: element.SlitWidth,
            SlitWidthUnit: element.SlitWidthUnit,
            Type: element.Type,
          });

          let InvIndex = this.Inventory.findIndex(
            (Item) => Item._id === element._id,
          );
          if (InvIndex > -1) {
            this.Inventory[InvIndex].Stock -= this.RequiredQuantity;
            this.InventoryToUpdate.push({
              ID: element._id,
              Qty: this.RequiredQuantity,
            });
          }
        });
      }
    } else {
      for (let i = 0; i < this.Requirements.length; i++) {
        if (
          this.Requirements[i].SKU === this.OneInventoryItem.SKU &&
          this.Requirements[i].EAN === this.OneInventoryItem.EAN &&
          this.Requirements[i].PartNumber ===
            this.OneInventoryItem.PartNumber &&
          this.Requirements[i].PalletFolio ===
            this.OneInventoryItem.PalletFolio &&
          this.Requirements[i].SerialNumber ===
            this.OneInventoryItem.SerialNumber &&
          this.Requirements[i].CustomerReference === this.OneInventoryItem._id
        ) {
          ExistReqBand = true;
          ReqIndex = i;

          break;
        }
      }

      for (let i = 0; i < this.PickInventory.length; i++) {
        if (
          this.PickInventory[i].SKU === this.OneInventoryItem.SKU &&
          this.PickInventory[i].EAN === this.OneInventoryItem.EAN &&
          this.PickInventory[i].PartNumber ===
            this.OneInventoryItem.PartNumber &&
          this.PickInventory[i].PalletFolio ===
            this.OneInventoryItem.PalletFolio &&
          this.PickInventory[i].SerialNumber ===
            this.OneInventoryItem.SerialNumber
        ) {
          ExistPickBand = true;
          PickIndex = i;

          break;
        }
      }

      if (ExistReqBand) {
        let QtyAux;
        QtyAux = this.Requirements[ReqIndex].RequiredQuantity.valueOf();
        QtyAux += this.RequiredQuantity.valueOf();
        this.Requirements[ReqIndex].RequiredQuantity = Number(QtyAux);
      } else {
        console.log('Inventory: ', this.OneInventoryItem);
        console.log('User: ', this.User);

        this.Requirements.push({
          RequirementFolio: this.RequirementFolio,
          RequirementName:
            this.RequirementName === ''
              ? this.RequirementNameAux
              : (this.Customer.ShortName === 'MOLITEC'
                  ? this.Customer.ShortName.slice(0, 4)
                  : this.Customer.ShortName.slice(0, 3)) +
                '-' +
                this.RequirementName,
          RequirementDate: this.Today,
          RequirementNumber: this.RequirementNumber,
          RelatedInventory: '',
          DeliveryDate: this.DeliveryDate,
          Container: this.OneInventoryItem.Container,
          UserPalletNumber: this.OneInventoryItem.UserPalletNumber,
          ItemCode: this.OneInventoryItem.ItemCode,
          ItemCategory: this.OneInventoryItem.ItemCategory,
          Location: this.OneInventoryItem.Location,
          Warehouse: this.OneInventoryItem.Warehouse,
          Customer: this.Customer.ShortName,
          Status: 'Active',
          SKU: this.OneInventoryItem.SKU,
          EAN: this.OneInventoryItem.EAN,
          RAN: this.OneInventoryItem.RAN,
          Description: this.OneInventoryItem.Description,
          PartNumber: this.OneInventoryItem.PartNumber,
          Equivalent: this.OneInventoryItem.Equivalent,
          SNP: this.OneInventoryItem.SNP,
          Invoice: this.OneInventoryItem.Invoice,
          Lot: this.OneInventoryItem.Lot,
          PackingList: this.OneInventoryItem.PackingList,
          SerialNumber: this.OneInventoryItem.SerialNumber,
          Origin: this.OneInventoryItem.Origin,
          Destination: this.OneInventoryItem.Destination,
          ExpirationDate: this.OneInventoryItem.ExpirationDate,
          ManufatureDate: this.OneInventoryItem.ManufatureDate,
          Weight: this.OneInventoryItem.FinalWeight,
          WeightUnit: this.OneInventoryItem.FinalWeightUnit,
          PurchaseOrder: this.OneInventoryItem.PurchaseOrder,
          RequiredQuantity: this.RequiredQuantity,
          JOB: this.OneInventoryItem.JOB,
          CDN: this.OneInventoryItem.CDN,
          CustomerReference: this.OneInventoryItem._id,
          PalletFolio: this.OneInventoryItem.PalletFolio,
          PalletNumber: this.OneInventoryItem.PalletNumber,
          UnitOfMeasurement: this.OneInventoryItem.UnitOfMeasurement,
          UserEmployee_ID: this.User.Employee_ID,
          Grade: this.OneInventoryItem.Grade,
          Load: this.OneInventoryItem.Load,
          SlitWidth: this.OneInventoryItem.SlitWidth,
          SlitWidthUnit: this.OneInventoryItem.SlitWidthUnit,
          CustomerPO: '',
        });
      }

      if (ExistPickBand) {
        let QtyAux;
        QtyAux = this.PickInventory[PickIndex].Stock.valueOf();
        QtyAux += this.RequiredQuantity.valueOf();
        this.PickInventory[PickIndex].Stock = Number(QtyAux);
      } else {
        this.PickInventory.push({
          _id: '',
          InboundDate: this.OneInventoryItem.InboundDate,
          Container: this.OneInventoryItem.Container,
          PalletFolio: this.OneInventoryItem.PalletFolio,
          PalletNumber: this.OneInventoryItem.PalletNumber,
          UserPalletNumber: this.OneInventoryItem.UserPalletNumber,
          ItemCode: this.OneInventoryItem.ItemCode,
          ItemCategory: this.OneInventoryItem.ItemCategory,
          SKU: this.OneInventoryItem.SKU,
          EAN: this.OneInventoryItem.EAN,
          RAN: 'N/A',
          PartNumber: this.OneInventoryItem.PartNumber,
          Equivalent: this.OneInventoryItem.Equivalent,
          Description: this.OneInventoryItem.Description,
          SNP: this.OneInventoryItem.SNP,
          Invoice: this.OneInventoryItem.Invoice,
          Lot: this.OneInventoryItem.Lot,
          PackingList: this.OneInventoryItem.PackingList,
          SerialNumber: this.OneInventoryItem.SerialNumber,
          Origin: this.OneInventoryItem.Origin,
          Destination: this.OneInventoryItem.Destination,
          InitWeight: this.OneInventoryItem.InitWeight,
          InitWeightUnit: this.OneInventoryItem.InitWeightUnit,
          FinalWeight: this.OneInventoryItem.FinalWeight,
          FinalWeightUnit: this.OneInventoryItem.FinalWeightUnit,
          TareWeight: this.OneInventoryItem.TareWeight,
          ExpirationDate: this.OneInventoryItem.ExpirationDate,
          ManufatureDate: this.OneInventoryItem.ManufatureDate,
          ExpirationDateAlert: this.OneInventoryItem.ExpirationDateAlert,
          ItemBlockingByExpiration:
            this.OneInventoryItem.ItemBlockingByExpiration,
          PurchaseOrder: this.OneInventoryItem.PurchaseOrder,
          Stock: this.RequiredQuantity,
          Warehouse: this.Warehouse,
          Customer: this.Customer.ShortName,
          Location: 'Reserved',
          IMMEX: this.OneInventoryItem.IMMEX,
          IMMEXValidity: this.OneInventoryItem.IMMEXValidity,
          JOB: this.OneInventoryItem.JOB,
          CDN: this.OneInventoryItem.CDN,
          Status: 'Required',
          UnitOfMeasurement: this.OneInventoryItem.UnitOfMeasurement,
          Grade: this.OneInventoryItem.Grade,
          Load: this.OneInventoryItem.Load,
          SlitWidth: this.OneInventoryItem.SlitWidth,
          SlitWidthUnit: this.OneInventoryItem.SlitWidthUnit,
          Type: this.OneInventoryItem.Type,
        });
      }

      for (let i = 0; i < this.Inventory.length; i++) {
        if (this.Inventory[i]._id === InventoryId) {
          console.log(this.Inventory[i].Description);
          this.Inventory[i].Stock -= this.RequiredQuantity;
          this.InventoryToUpdate.push({
            ID: InventoryId,
            Qty: this.RequiredQuantity,
          });
          break;
        }
      }
    }

    console.log('Requirements: ', this.Requirements);
    console.log('Pick Inventory: ', this.PickInventory);
    this.RequiredQuantity = 0;
  }

  ValidateRequiredQuantityNotGreaterStock(
    Stock: number,
    RequiredQunatity: number,
    InventoryId: String,
  ) {
    if (Stock < RequiredQunatity) {
      Swal.fire(
        'Error',
        'La cantidad requerida no puede ser mayor que el inventario disponible',
        'error',
      );
      this.RequiredQuantity = 0;
      return;
    }
    this.AddToRequirementList(InventoryId);
  }

  ValidateRequiredQuantityNotGreaterStockForConsolidatedInventory(
    Stock: number,
    RequiredQuantity: number,
  ) {
    if (Stock < RequiredQuantity) {
      Swal.fire(
        'Error',
        'La cantidad requerida no puede ser mayor que el inventario disponible',
        'error',
      );
      this.RequiredQuantity = 0;
      return;
    }

    this.AddToRequirementListFromConsolidatedInventory();
  }

  //TODO
  SaveRequirement() {
    if (this.Customer.ShortName === 'HOVO') {
      this.Requirements.forEach((element) => {
        element.CustomerPO = this.RequirementPO;
        element.Destination = this.RequirementDestination.toUpperCase();
      });
    }

    this.InventoryToUpdate.shift();

    this.RequirementsService.CreateNewRequirements(
      this.Requirements,
      this.PickInventory,
      this.InventoryToUpdate,
      this.Token,
    ).subscribe({
      next: (resp) => {
        Swal.fire(
          'Notificación',
          'Se creo el requerimiento de manera exitosa',
          'success',
        );
        this.router.navigate(['/Requirement/RequirementList']);
      },
      error: (err) => {
        Swal.fire('Error', 'Algo impide crear el requerimiento', 'error');
      },
    });
  }

  OnChange(event: any) {
    this.MyFile = event.target.files[0];
  }

  UploadFile() {
    this.FilesService.UploadRequirementFile(
      this.MyFile,
      this.RequirementFolio,
      this.Warehouse,
      this.User.Employee_ID,
      this.Token,
    ).subscribe({
      next: (resp) => {
        Swal.fire(
          'Notificación',
          'Se cargo correctamente el archivo',
          'success',
        );
        switch (this.Customer.ShortName) {
          case 'RABBIT':
            this.FilesService.CreateRouteForRABBIT(
              this.MyFile,
              this.RequirementFolio,
              this.Warehouse,
              this.User.Employee_ID,
              this.Token,
            ).subscribe({
              next: (resp) => {
                Swal.fire(
                  'Notificación',
                  'Se crearon las rutas de manera satisfactoria',
                  'success',
                );
              },
              error: (err) => {
                if (err.status === 422) {
                  Swal.fire(
                    'Error',
                    'El archivo que se cargo es de una fecha antigua, revise el requerimiento',
                    'error',
                  );
                } else {
                  Swal.fire(
                    'Error',
                    'Algo impide el procesamiento del requerimeinto',
                    'error',
                  );
                }
              },
            });
            break;
          case 'KRONOZ':
            this.FilesService.CreateRequirementKRONOZ(
              this.MyFile,
              this.RequirementFolio,
              this.Warehouse,
              this.User.Employee_ID,
              this.Token,
            ).subscribe({
              next: (resp) => {
                Swal.fire(
                  'Notificación',
                  'Se crearo el requerimiento',
                  'success',
                );
              },
              error: (err) => {
                Swal.fire(
                  'Error',
                  'Algo impide el procesamiento del requerimeinto',
                  'error',
                );
              },
            });
            break;
          case 'AHLSTROM':
            this.FilesService.TransformPDFtoJSON(
              this.MyFile,
              this.RequirementFolio,
              this.Warehouse,
              this.User.Employee_ID,
              this.Token,
            ).subscribe({
              next: (resp) => {
                console.log('The PDF file was converted to a JSON file.');
                this.FilesService.CreateRequirementAHLSTROM(
                  this.MyFile,
                  this.RequirementFolio,
                  this.Warehouse,
                  this.User.Employee_ID,
                  this.Token,
                ).subscribe({
                  next: (resp) => {
                    Swal.fire(
                      'Notificación',
                      'Se crearo el requerimiento',
                      'success',
                    );
                  },
                  error: (err) => {
                    Swal.fire(
                      'Error',
                      'Algo impide el procesamiento del requerimeinto',
                      'error',
                    );
                  },
                });
              },
              error: (err) => {
                Swal.fire(
                  'Error',
                  'Algo impide el procesamiento del archivo PDF',
                  'error',
                );
              },
            });
            break;
        }
      },
      error: (err) => {
        Swal.fire('Error', 'Algo impide la carga del archivo', 'error');
      },
    });
  }

  ConfirmDeliveryDate() {
    Swal.fire({
      title: 'Notificación',
      text: `¿La fecha (${this.DeliveryDate}) es la fecha que desea definir como fecha de entrega para el Requerimiento?, la fecha no podra ser cambiada una vez confirmada`,
      icon: 'question',
      showDenyButton: true,
      denyButtonText: 'No',
      confirmButtonText: 'Si',
      allowOutsideClick: false,
    }).then((result) => {
      if (result.isConfirmed) {
        this.DeliveryDateValidationBand = true;
      }
    });
  }

  NewDeliveryDate() {
    this.RequirementNumber++;
    if (this.Customer.ShortName === 'MOLITEC') {
      this.RequirementFolio =
        'R' +
        moment().format('YYMMDDhhmmss') +
        this.Customer.ShortName.slice(0, 4);
      this.RequirementNameAux =
        this.Customer.ShortName.slice(0, 4) +
        '-' +
        moment().format('DDMMYY') +
        '-' +
        this.RequirementNumber;
    } else {
      this.RequirementFolio =
        'R' +
        moment().format('YYMMDDhhmmss') +
        this.Customer.ShortName.slice(0, 3);
      this.RequirementNameAux =
        this.Customer.ShortName.slice(0, 3) +
        '-' +
        moment().format('DDMMYY') +
        '-' +
        this.RequirementNumber;
    }

    this.DeliveryDateValidationBand = false;
  }

  FormatinStringDate(Date: String) {
    let result;
    if (Date === 'N/A' || Date === null || Date === undefined) {
      result = 'N/A';
    } else {
      let Aux = Date.split(/-/);

      result = Aux[2] + '/' + Aux[1] + '/' + Aux[0];
    }
    return result;
  }
}
