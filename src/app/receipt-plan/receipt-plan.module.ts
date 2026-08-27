import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReceiptPlanRoutingModule } from './receipt-plan-routing.module';
import { ReceiptPlanListComponent } from './receipt-plan-list/receipt-plan-list.component';
import { ReceiptPlanDetailComponent } from './receipt-plan-detail/receipt-plan-detail.component';
import { NewReceiptPlanComponent } from './new-receipt-plan/new-receipt-plan.component';
import { SharedModule } from '../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';


@NgModule({
  declarations: [
    ReceiptPlanListComponent,
    ReceiptPlanDetailComponent,
    NewReceiptPlanComponent
  ],
  imports: [
    CommonModule,
    ReceiptPlanRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ]
})
export class ReceiptPlanModule { }
