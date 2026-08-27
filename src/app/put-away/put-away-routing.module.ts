import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PutAwayListComponent } from './put-away-list/put-away-list.component';
import { PutAwayDetailComponent } from './put-away-detail/put-away-detail.component';
import { NewPutAwayComponent } from './new-put-away/new-put-away.component';

const routes: Routes = [
  {
    path:"PutAwayList",
    component:PutAwayListComponent
  },{
    path:"PutAwayDetail",
    component:PutAwayDetailComponent
  },{
    path:"NewPutAway",
    component:NewPutAwayComponent
  },{
    path:"",redirectTo:"PutAwayList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PutAwayRoutingModule { }
