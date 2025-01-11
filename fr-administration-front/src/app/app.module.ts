import { HTTP_INTERCEPTORS, provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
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
import { AssociationsListComponent } from './associations-list/associations-list.component';



@NgModule({
  declarations: [
    AppComponent,
    UsersListComponent,
    LoginComponent,
    NavComponent,
    AssociationsListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatTableModule,
    FormsModule,
    RouterModule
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
