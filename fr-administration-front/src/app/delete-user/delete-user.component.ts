import { Component, OnInit } from '@angular/core';
import { lastValueFrom, Observable } from 'rxjs';
import { UsersListComponent } from '../users-list/users-list.component';
import { HttpClient } from '@angular/common/http';
import { ApiHelperService } from '../api-helper.service';

@Component({
  selector: 'app-delete-user',
  standalone: false,
  
  templateUrl: './delete-user.component.html',
  styleUrl: './delete-user.component.scss'
})
export class DeleteUserComponent implements OnInit {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'age', 'actions'];
  dataSource: any[] = []; // Tableau des utilisateurs récupérés  
  constructor(
    private http: HttpClient,
    private api: ApiHelperService
  ) { 
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/users/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }

  // Méthode pour supprimer un utilisateur
  deleteUser(user: any): void {
    const userId = user.id; // Récupération de l'id de l'utilisateur à supprimer

    // Requête DELETE à l'API
    const request = this.http.delete(`http://localhost:3000/users/${userId}`);
    
    // Utilisation de lastValueFrom pour attendre la réponse avant de mettre à jour la vue
    lastValueFrom(request).then(() => {
      // Rechargement de la liste des utilisateurs après suppression
      this.loadUsers();
    }).catch(error => {
      console.error('Erreur lors de la suppression de l\'utilisateur', error);
    });
  }

  // deleteUser(user: any): void {
  //   console.log('Deleting user:', user);
  //   // Vous pouvez ajouter ici la logique pour supprimer l'utilisateur
  // }
}
