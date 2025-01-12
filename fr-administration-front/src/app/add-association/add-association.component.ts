import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { lastValueFrom, Observable } from 'rxjs';
import { ApiHelperService } from '../api-helper.service';

@Component({
  selector: 'app-add-association',
  standalone: false,
  
  templateUrl: './add-association.component.html',
  styleUrl: './add-association.component.scss'
})
export class AddAssociationComponent implements OnInit {
  
  dataSource: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
    private api: ApiHelperService
  ) {}

  onSubmit(): void {
    const name: string = (document.getElementById('name') as HTMLInputElement).value;
    const selectElement = document.getElementById('idUsers') as HTMLSelectElement;
    // Récupérer les IDs des utilisateurs sélectionnés
    const idUsers: number[] = Array.from(selectElement.selectedOptions)
                                    .map(option => +option.value);  // Convertir la valeur en nombre

    console.log("idUsers", idUsers);  // Afficher les IDs sélectionnés
    console.log("name", name);  // Afficher le nom de l'association

    // Envoi des données à l'API
    this.api.post({ endpoint: '/associations/', data: { idUsers, name } })
      .then(response => {
        console.log('Association added successfully', response);

        // Rediriger vers la liste des associations ou un autre écran
        this.router.navigate(['/associations']);
      })
      .catch(error => {
        console.error('Error adding a', error);
        alert('An error occurred while adding the association');
      });
  }
  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/users/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }
}
