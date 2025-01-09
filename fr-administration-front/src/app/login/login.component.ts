import { Component, OnInit } from '@angular/core';
import { ApiHelperService } from '../api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: false,
  
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent implements OnInit {

  constructor(
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService,
    private router: Router
  ) {}
    
  login(): void {
    const username: string = (document.getElementById('username') as HTMLInputElement).value;
    const password: string = (document.getElementById('password') as HTMLInputElement).value;
    console.log(username, password); 
    this.api.post({endpoint: '/auth/login', data: { username, password }}).then(response => {
      this.tokenStorageService.save(response.access_token);
      console.log("response :", response);
      console.log("response.access_token :", response.access_token);

      if (this.tokenStorageService.isLogged()) {
        console.log('Logged in');
        this.router.navigate(['/users']);
      } else {
        console.log('Not logged in');
        alert('Incorrect username or password');
      }
    }, error => {
      console.error('Login failed', error);
      alert('Incorrect username or password');
    });
  }
  
  ngOnInit(): void {}

}
