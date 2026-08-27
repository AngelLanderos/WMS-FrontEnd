import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CyclicCountingListComponent } from './cyclic-counting-list/cyclic-counting-list.component';
import { CyclicCountingDetailComponent } from './cyclic-counting-detail/cyclic-counting-detail.component';
import { NewCyclicCountingComponent } from './new-cyclic-counting/new-cyclic-counting.component';

const routes: Routes = [
  {
    path:"CyclicCoutingList",
    component:CyclicCountingListComponent
  },{
    path:"CyclicCoutingDetail",
    component: CyclicCountingDetailComponent
  },{
    path:"NewCyclicCounting",
    component:NewCyclicCountingComponent
  },{
    path:"",redirectTo:"CyclicCoutingList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CyclicCountingRoutingModule { }
