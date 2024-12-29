import { Component, OnInit } from '@angular/core';
import { ApiHelperService } from '../api-helper.service';


@Component({
  selector: 'app-login',
  standalone: false,
  
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent implements OnInit {

  constructor(
    private api: ApiHelperService
  ) {}
    
  login(): void {
    const username: string = (document.getElementById('username') as HTMLInputElement).value;
    const password: string = (document.getElementById('password') as HTMLInputElement).value;
    console.log(username, password); 
    this.api.post({endpoint: '/auth/login', data: { username, password }}).then(response => console.log(response));
  }
  
  ngOnInit(): void {}

}
