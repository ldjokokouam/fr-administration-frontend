import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { BrowserModule } from '@angular/platform-browser';
<<<<<<< HEAD
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
=======
import { provideHttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { TokenHttpInterceptor } from './interceptors/token.interceptor';
>>>>>>> 538ef841fdb7fc96c1823b35da977a0f1345f715
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
<<<<<<< HEAD
import { ProfileComponent } from './profile/profile.component';
import { UsersListComponent } from './users-list/users-list.component';
=======
import { NavComponent } from './nav/nav.component';
>>>>>>> 538ef841fdb7fc96c1823b35da977a0f1345f715


@NgModule({
  declarations: [
    AppComponent,
    UsersListComponent,
    LoginComponent,
<<<<<<< HEAD
    ProfileComponent
=======
    NavComponent
>>>>>>> 538ef841fdb7fc96c1823b35da977a0f1345f715
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatTableModule,
    FormsModule
  ],
  providers: [
    provideAnimationsAsync(),
    provideHttpClient(), // Nouvelle méthode pour fournir le service HttpClient
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenHttpInterceptor,
      multi: true,
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
