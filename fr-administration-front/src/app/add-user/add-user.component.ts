import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiHelperService } from '../api-helper.service';
import { lastValueFrom, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-add-user',
  standalone: false,
  
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.scss'
})
export class AddUserComponent implements OnInit {
user: any;
  constructor(
    private api: ApiHelperService, 
    private router: Router
  ) {}

  // Méthode appelée lors de la soumission du formulaire
  onSubmit(): void {
    console.log('Form submitted');
    // Récupérer les valeurs des champs du formulaire
    const firstname: string = (document.getElementById('firstname') as HTMLInputElement).value;
    const lastname: string = (document.getElementById('lastname') as HTMLInputElement).value;
    const age: string = (document.getElementById('age') as HTMLInputElement).value;
    const password: string = (document.getElementById('password') as HTMLInputElement).value;

    console.log(firstname, lastname, age, password);

    // Envoi des données à l'API
    this.api.post({ endpoint: '/users/', data: { lastname, firstname, age: +age, password } })
      .then(response => {
        console.log('User added successfully', response);

        // Rediriger vers la liste des utilisateurs ou un autre écran
        this.router.navigate(['/users']);
      })
      .catch(error => {
        console.error('Error adding user', error);
        alert('An error occurred while adding the user');
      });
  }

  ngOnInit(): void {}
}
