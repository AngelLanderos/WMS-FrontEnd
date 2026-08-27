import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { NewUserComponent } from './new-user/new-user.component';
import { ManagePasswordComponent } from './manage-password/manage-password.component.js';

const routes: Routes = [
  {
    path:"UserList",
    component:UserListComponent
  },{
    path:"UserDetail",
    component:UserDetailComponent
  },{
    path:"NewUser",
    component:NewUserComponent
  },{
    path:"ManagePassword",
    component:ManagePasswordComponent
  },{
    path:"",
    redirectTo:"UserList",
    pathMatch:"full"
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
