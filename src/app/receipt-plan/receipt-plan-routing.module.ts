import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReceiptPlanListComponent } from './receipt-plan-list/receipt-plan-list.component';
import { ReceiptPlanDetailComponent } from './receipt-plan-detail/receipt-plan-detail.component';
import { NewReceiptPlanComponent } from './new-receipt-plan/new-receipt-plan.component';

const routes: Routes = [
  {
    path:"ReceiptPlanList",
    component:ReceiptPlanListComponent
  },{
    path:"ReceiptPlanDetail",
    component:ReceiptPlanDetailComponent
  },{
    path:"NewReceiptPlan",
    component:NewReceiptPlanComponent
  },{
    path:"",redirectTo:"ReceiptPlanList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReceiptPlanRoutingModule { }
