import { Component } from '@angular/core';
import { ApiHelperService } from '../api-helper.service';
import { Router } from '@angular/router';
import { lastValueFrom, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-delete-role',
  standalone: false,
  
  templateUrl: './delete-role.component.html',
  styleUrl: './delete-role.component.scss'
})
export class DeleteRoleComponent {
  displayedColumns: string[] = ['id', 'name', 'idUser', 'idAssociation', 'actions'];
  dataSource: any[] = []; // Tableau des utilisateurs récupérés  
  constructor(
    private http: HttpClient,
    private api: ApiHelperService
  ) { 
  }

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/roles/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }

  // Méthode pour supprimer un role
  deleteRole(role: any): void {
    const idUser = role.idUser; 
    const idAssociation = role.idAssociation;

    // Requête DELETE à l'API
    const request = this.http.delete(`http://localhost:3000/roles/${idUser}/${idAssociation}`);
    
    // Utilisation de lastValueFrom pour attendre la réponse avant de mettre à jour la vue
    lastValueFrom(request).then(() => {
      // Rechargement de la liste des roles après suppression
      this.loadRoles();
    }).catch(error => {
      console.error('Erreur lors de la suppression du role', error);
    });
  }
}
