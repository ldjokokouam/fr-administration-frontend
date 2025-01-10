import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { UsersListComponent } from './users-list/users-list.component';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
<<<<<<< HEAD
  { path: 'users', component: UsersListComponent },
  { path: '', component: LoginComponent },
  { path: 'profile', component:LoginComponent}
  
=======
  { path: 'users', component: UsersListComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo:'login', pathMatch:'full'}
>>>>>>> 538ef841fdb7fc96c1823b35da977a0f1345f715
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
