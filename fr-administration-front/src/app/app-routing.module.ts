import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssociationsListComponent } from './associations-list/associations-list.component';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './login/login.component';
import { ModifierProfileComponent } from './modifier-profile/modifier-profile.component';
import { ProfileComponent } from './profile/profile.component';
import { UsersListComponent } from './users-list/users-list.component';
import { AddUserComponent } from './add-user/add-user.component';

const routes: Routes = [
  { path: 'users', component: UsersListComponent, canActivate: [authGuard] },
  { path: 'associations', component: AssociationsListComponent, 
    //canActivate: [authGuard] 
  },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo:'login', pathMatch:'full'},
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'modifierProfile', component: ModifierProfileComponent },
  { path: 'addUser', component: AddUserComponent },
  { path: '', redirectTo:'login', pathMatch:'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
