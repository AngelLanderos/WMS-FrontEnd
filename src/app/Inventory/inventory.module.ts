import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InventoryRoutingModule } from './inventory-routing.module';
import { InventoryListComponent } from './inventory-list/inventory-list.component';
import { InventoryDetailComponent } from './inventory-detail/inventory-detail.component';
import { NewInventoryComponent } from './new-inventory/new-inventory.component';
import { SharedModule } from '../shared/shared.module.js';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { SpecialInventoryReportComponent } from './special-inventory-report/special-inventory-report.component';


@NgModule({
  declarations: [
    InventoryListComponent,
    InventoryDetailComponent,
    NewInventoryComponent,
    SpecialInventoryReportComponent
  ],
  imports: [
    CommonModule,
    InventoryRoutingModule,
    SharedModule,
    FormsModule,
    NgxPaginationModule
  ]
})
export class InventoryModule { }
