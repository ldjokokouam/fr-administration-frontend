import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddUserComponent } from './add-user/add-user.component';
import { AssociationsListComponent } from './associations-list/associations-list.component';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './login/login.component';
import { ModifierProfileComponent } from './modifier-profile/modifier-profile.component';
import { ProfileComponent } from './profile/profile.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { UsersListComponent } from './users-list/users-list.component';
import { DeleteUserComponent } from './delete-user/delete-user.component';
import { AddAssociationComponent } from './add-association/add-association.component';  
import { DeleteAssociationComponent } from './delete-association/delete-association.component';
import { ModifierAssociationComponent } from './modifier-association/modifier-association.component';
import { RolesListComponent } from './roles-list/roles-list.component';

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
  { path: 'profile/:id', component: UserProfileComponent },  // Nouvelle route pour le profil d'un utilisateur
  
  { path: 'deleteUser', component: DeleteUserComponent },
  { path: 'addAssociation', component: AddAssociationComponent },
  { path: 'modifierAssociation', component: ModifierAssociationComponent },
  { path: 'roles', component: RolesListComponent },
  { path: 'deleteAssociation', component: DeleteAssociationComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
