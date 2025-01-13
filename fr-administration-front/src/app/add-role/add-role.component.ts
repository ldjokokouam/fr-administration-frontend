import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { lastValueFrom, Observable } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';
import { Router } from '@angular/router';
import { ApiHelperService } from '../api-helper.service';

@Component({
  selector: 'app-add-role',
  standalone: false,
  
  templateUrl: './add-role.component.html',
  styleUrl: './add-role.component.scss'
})
export class AddRoleComponent implements OnInit {

  constructor(
    private router: Router,
    private api: ApiHelperService
) {}

  ngOnInit() {  
  }

  onSubmit(): void {
    const name: string = (document.getElementById('name') as HTMLInputElement).value;
    const idUser: string = (document.getElementById('idUser') as HTMLInputElement).value;
    const idAssociation: string = (document.getElementById('idAssociation') as HTMLInputElement).value;
    console.log(name, +idUser, +idAssociation);
    
    // Envoi des données à l'API
    this.api.post({ endpoint: '/roles/', data: { name, idUser: +idUser, idAssociation: +idAssociation } })
      .then(response => {
        console.log('Role added successfully', response);

        // Rediriger vers la liste des roles ou un autre écran
        this.router.navigate(['/roles']);
      })
      .catch(error => {
        console.error('Error adding a', error);
        alert('An error occurred while adding the role');
      });
  }
}
