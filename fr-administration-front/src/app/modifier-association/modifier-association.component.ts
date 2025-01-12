import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiHelperService } from '../api-helper.service';
import { lastValueFrom, Observable } from 'rxjs';

@Component({
  selector: 'app-modifier-association',
  standalone: false,
  
  templateUrl: './modifier-association.component.html',
  styleUrl: './modifier-association.component.scss'
})
export class ModifierAssociationComponent implements OnInit {
  displayedColumns: string[] = ['id', 'users', 'name'];
  dataSource: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
    private api: ApiHelperService
  ) {}  

  ngOnInit(): void {
    this.loadAssociations();
  }

  loadAssociations(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/associations/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }

  onSubmit(): void {
    const name: string = (document.getElementById('name') as HTMLInputElement).value;
    const idAssociation: string = (document.getElementById('idAssociation') as HTMLInputElement).value;

    console.log("idAssociation", idAssociation);  // Afficher l'ID sélectionné
    console.log("name", name);  // Afficher le nom de l'association

    // Envoi des données à l'API
    this.api.put({ endpoint: `/associations/${+idAssociation}`, data: { name } })
      .then(response => {
        console.log('Association updated successfully', response);

        // Rediriger vers la liste des associations ou un autre écran
        this.router.navigate(['/associations']);
      })
      .catch(error => {
        console.error('Error update a', error);
        alert('An error occurred while updating the association');
      });
  }
}
