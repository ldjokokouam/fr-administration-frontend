import { Component } from '@angular/core';

@Component({
  selector: 'app-nav',
  standalone: false,
  
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})

export class NavComponent {
  service: any;
  route: any;
  logout(): void {
    console.log("click on logout !");

    this.service.clear();
    this.route.navigateByUrl("/login");

}
}
