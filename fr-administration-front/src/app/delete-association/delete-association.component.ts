import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { lastValueFrom, Observable } from 'rxjs';

@Component({
  selector: 'app-delete-association',
  standalone: false,
  
  templateUrl: './delete-association.component.html',
  styleUrl: './delete-association.component.scss'
})
export class DeleteAssociationComponent {
  displayedColumns: string[] = ['id', 'users', 'name', 'actions'];
  dataSource: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
) {}

  ngOnInit() {
    console.log("AssociationsListComponent initialized!");
    this.loadAssociations();  
  }

  loadAssociations(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/associations/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }

  // Méthode pour supprimer un association
  deleteAssociation(association: any): void {
    const associationId = association.id; // Récupération de l'id de l'association à supprimer

    // Requête DELETE à l'API
    const request = this.http.delete(`http://localhost:3000/associations/${associationId}`);
    
    // Utilisation de lastValueFrom pour attendre la réponse avant de mettre à jour la vue
    lastValueFrom(request).then(() => {
      // Rechargement de la liste des associations après suppression
      this.loadAssociations();
    }).catch(error => {
      console.error('Erreur lors de la suppression de l\'association', error);
    });
  }
}
