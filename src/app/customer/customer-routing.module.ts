import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerListComponent } from './customer-list/customer-list.component';
import { CustomerDetailComponent } from './customer-detail/customer-detail.component';
import { NewCustomerComponent } from './new-customer/new-customer.component';

const routes: Routes = [
  {
    path:"CustomerList",
    component:CustomerListComponent
  },{
    path:"CustomerDetail",
    component:CustomerDetailComponent
  },{
    path:"NewCustomer",
    component:NewCustomerComponent
  },{
    path:"",
    redirectTo:"CustomerList",
    pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { }
