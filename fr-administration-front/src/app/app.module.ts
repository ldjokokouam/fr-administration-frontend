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
import { AddUserComponent } from './add-user/add-user.component';
<<<<<<< HEAD
import { UserProfileComponent } from './user-profile/user-profile.component';
=======
import { DeleteUserComponent } from './delete-user/delete-user.component';
import { AddAssociationComponent } from './add-association/add-association.component';
import { DeleteAssociationComponent } from './delete-association/delete-association.component';
>>>>>>> 0fa64d5 (Ajout de deleteuser, deleteassociation et addassociation)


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
<<<<<<< HEAD
    UserProfileComponent
=======
    DeleteUserComponent,
    AddAssociationComponent,
    DeleteAssociationComponent
>>>>>>> 0fa64d5 (Ajout de deleteuser, deleteassociation et addassociation)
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
