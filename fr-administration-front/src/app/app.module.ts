import { HTTP_INTERCEPTORS, HttpClientModule, provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { BrowserModule } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TokenHttpInterceptor } from './interceptors/token.interceptor';
import { LoginComponent } from './login/login.component';

import { UsersListComponent } from './users-list/users-list.component';

import { RouterModule } from '@angular/router';
import { AssociationsListComponent } from './associations-list/associations-list.component';
import { ModifierProfileComponent } from './modifier-profile/modifier-profile.component';
import { NavComponent } from './nav/nav.component';
import { ProfileComponent } from './profile/profile.component';

import { MatIconModule } from '@angular/material/icon';
import { AddAssociationComponent } from './add-association/add-association.component';
import { AddUserComponent } from './add-user/add-user.component';
import { DeleteAssociationComponent } from './delete-association/delete-association.component';
import { DeleteUserComponent } from './delete-user/delete-user.component';
import { FooterComponent } from './footer/footer.component';
import { ModifierAssociationComponent } from './modifier-association/modifier-association.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { RolesListComponent } from './roles-list/roles-list.component';
import { AddRoleComponent } from './add-role/add-role.component';
import { DeleteRoleComponent } from './delete-role/delete-role.component';
import { ModifierRoleComponent } from './modifier-role/modifier-role.component';


@NgModule({
  declarations: [
    AppComponent,
    UsersListComponent,
    LoginComponent,
    NavComponent,
    ProfileComponent,
    AssociationsListComponent,
    ModifierProfileComponent,
    AddUserComponent,
    UserProfileComponent,
    DeleteUserComponent,
    AddAssociationComponent,
    DeleteAssociationComponent,
    FooterComponent,
    ModifierAssociationComponent,
    ModifierAssociationComponent,
    RolesListComponent,
    AddRoleComponent,
    DeleteRoleComponent,
    ModifierRoleComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatTableModule,
    FormsModule,
    RouterModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatIconModule
  ],
  providers: [
    provideAnimationsAsync(),
    provideHttpClient(), 
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenHttpInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
