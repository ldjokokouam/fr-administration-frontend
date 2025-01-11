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
import { NavComponent } from './nav/nav.component';
<<<<<<< HEAD
import { ProfileComponent } from './profile/profile.component';
=======
import { AssociationsListComponent } from './associations-list/associations-list.component';
>>>>>>> fa471bfcd2a6a945b327e4e447ae989c47a7a0fc



@NgModule({
  declarations: [
    AppComponent,
    UsersListComponent,
    LoginComponent,
    NavComponent,
<<<<<<< HEAD
    ProfileComponent
=======
    AssociationsListComponent
>>>>>>> fa471bfcd2a6a945b327e4e447ae989c47a7a0fc
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatTableModule,
    FormsModule,
    RouterModule,
    ReactiveFormsModule,
    HttpClientModule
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
