import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InspectionListComponent } from './inspection-list/inspection-list.component.js';
import { InspectionDetailComponent } from './inspection-detail/inspection-detail.component.js';
import { NewInspectionComponent } from './new-inspection/new-inspection.component.js';

const routes: Routes = [
  {
    path:"InspectionList",
    component:InspectionListComponent
  },{
    path:"InspectionDetail",
    component:InspectionDetailComponent
  },{
    path:"NewInspection",
    component:NewInspectionComponent
  },{
    path:"",redirectTo:"InspectionList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InspectionRoutingModule { }
