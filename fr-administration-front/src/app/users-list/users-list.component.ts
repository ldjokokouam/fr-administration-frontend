import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, lastValueFrom, map, of } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';
import { ApiHelperService } from '../api-helper.service';



// export class User {
//   constructor(
//     public id: number,
//     public password: string,
//     public lastname: string,
//     public firstname: string,
//     public age: number
//   ) {}
// }

// const users: User[] = [
//   new User(1, 'mdp1', 'Doe', 'John', 23),
//   new User(1, 'mdp2', 'Doe', 'Jane', 32)
// ]

@Component({
  selector: 'app-users-list',
  standalone: false,
  
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss'
})


export class UsersListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'lastname', 'firstname', 'age', 'extraColumn'];

  // dataSource = users;
  dataSource: any[] = []; // Tableau des utilisateurs récupérés
  roles: any[] = [];
  errorMessage: string | null = null;
  user: any = null; // Données de l'utilisateur

  constructor(
    private http: HttpClient,
    private tokenStorageService: TokenStorageService,
    private router: Router,
    private api: ApiHelperService
) {}

  ngOnInit() {
    console.log("UsersListComponent initialized!");
    this.loadUsers(); 
    // this.loadRoles();
    this.isAdminForAssociation();
  }

  loadUsers(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/users/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }

  isAdminForAssociation(): Observable<boolean> {
    const userId = Number(this.tokenStorageService.getUserId());
  
    // Vérification de l'existence de l'utilisateur
    if (!userId) {
      this.errorMessage = 'Utilisateur non connecté ou token invalide.';
      return of(false); // Retourner un observable avec `false`
    }
  
    // Appel HTTP pour récupérer les rôles
    const request: Observable<any> = this.http.get('http://localhost:3000/roles/all', { observe: 'response' });
  
    return request.pipe(
      map(response => {
        // Récupérer les rôles
        this.roles = response.body;
  
        // Vérifier si les rôles sont valides
        if (!this.roles) {
          this.errorMessage = 'Impossible de charger les rôles.';
          return false; // Retourner `false` si les rôles ne sont pas disponibles
        }
  
        // Rechercher un rôle correspondant à l'utilisateur et à l'association
        const userRole = this.roles.find(role => role.idUser === userId && role.name === 'Admin');
        
        // Si un rôle est trouvé et que c'est un Admin, retourner `true`
        return userRole ? true : false;
      }),
      catchError(error => {
        console.error('Error loading roles:', error); // Afficher les erreurs dans la console
        this.errorMessage = 'Erreur lors du chargement des rôles.';
        return of(false); // Retourner `false` en cas d'erreur
      })
    );
  }
  
  onAddUser(): void {
    // Vous vous abonnez à l'Observable retourné par isAdminForAssociation
    this.isAdminForAssociation().subscribe(
      (isAdmin) => {
        if (!isAdmin) {
          this.errorMessage = 'Vous n\'êtes pas autorisé à ajouter un utilisateur.';
          
          // Affichage du message d'erreur dans une fenêtre pop-up (alert)
          alert(this.errorMessage); // Affiche un pop-up avec le message
          return;
        }
  
        // Si l'utilisateur est admin, continuer la navigation
        this.router.navigate(['/addUser']);
        console.log("Add user clicked!");
      },
      (error) => {
        console.error('Erreur lors de la vérification des droits', error);
        this.errorMessage = 'Erreur lors de la vérification des droits.';
        alert(this.errorMessage); // Afficher un pop-up en cas d'erreur
      }
    );
  }
  

  onDeleteUser(): void {
    // Vous vous abonnez à l'Observable retourné par isAdminForAssociation
    this.isAdminForAssociation().subscribe(
      (isAdmin) => {
        if (!isAdmin) {
          this.errorMessage = 'Vous n\'êtes pas autorisé à supprimer un utilisateur.';
          
          // Affichage du message d'erreur dans une fenêtre pop-up (alert)
          alert(this.errorMessage); // Affiche un pop-up avec le message
          return;
        }
  
        // Si l'utilisateur est admin, continuer la navigation
        this.router.navigate(['/deleteUser']);
        console.log("Delete user clicked!");
      },
      (error) => {
        console.error('Erreur lors de la vérification des droits', error);
        this.errorMessage = 'Erreur lors de la vérification des droits.';
        alert(this.errorMessage); // Afficher un pop-up en cas d'erreur
      }
    );
  }
  
}
