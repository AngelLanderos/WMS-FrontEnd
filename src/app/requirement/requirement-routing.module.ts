import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RequirementListComponent } from './requirement-list/requirement-list.component.js';
import { RequirementDetailComponent } from './requirement-detail/requirement-detail.component.js';
import { NewRequirementComponent } from './new-requirement/new-requirement.component.js';

const routes: Routes = [
  {
    path:"RequirementList",
    component:RequirementListComponent
  },{
    path:"RequirementDetail",
    component:RequirementDetailComponent
  },{
    path:"NewRequirement",
    component:NewRequirementComponent
  },{
    path:"",redirectTo:"RequirementList",pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RequirementRoutingModule { }
