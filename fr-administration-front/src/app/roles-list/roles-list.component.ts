import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, lastValueFrom, map, Observable, of } from 'rxjs';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-roles-list',
  standalone: false,
  
  templateUrl: './roles-list.component.html',
  styleUrl: './roles-list.component.scss'
})
export class RolesListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'idUser', 'idAssociation'];
  errorMessage: string | null = null;
  roles: any[] = [];
  dataSource: any[] = []; // Tableau des utilisateurs récupérés

  constructor(
    private http: HttpClient,
    private tokenStorageService: TokenStorageService,
    private router: Router
) {}

  ngOnInit() {
    console.log("UsersListComponent initialized!");
    this.loadRoles();  
    this.isAdmin();
  }

  loadRoles(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/roles/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }


  isAdmin(): Observable<boolean> {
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
  
  onAddRole(): void {
    // Vous vous abonnez à l'Observable retourné par isAdminForAssociation
    this.isAdmin().subscribe(
      (isAdmin) => {
        if (!isAdmin) {
          this.errorMessage = 'Vous n\'êtes pas autorisé à ajouter un role.';
          
          // Affichage du message d'erreur dans une fenêtre pop-up (alert)
          alert(this.errorMessage); // Affiche un pop-up avec le message
          return;
        }
  
        // Si l'utilisateur est admin, continuer la navigation
        this.router.navigate(['/addRole']);
        console.log("Add role clicked!");
      },
      (error) => {
        console.error('Erreur lors de la vérification des droits', error);
        this.errorMessage = 'Erreur lors de la vérification des droits.';
        alert(this.errorMessage); // Afficher un pop-up en cas d'erreur
      }
    );
  }

  onUpdateRole(): void {
    // Vous vous abonnez à l'Observable retourné par isAdminForAssociation
    this.isAdmin().subscribe(
      (isAdmin) => {
        if (!isAdmin) {
          this.errorMessage = 'Vous n\'êtes pas autorisé à modifier une role.';
          
          // Affichage du message d'erreur dans une fenêtre pop-up (alert)
          alert(this.errorMessage); // Affiche un pop-up avec le message
          return;
        }
  
        // Si l'utilisateur est admin, continuer la navigation
        this.router.navigate(['/modifierRole']);
        console.log("Update association clicked!");
      },
      (error) => {
        console.error('Erreur lors de la vérification des droits', error);
        this.errorMessage = 'Erreur lors de la vérification des droits.';
        alert(this.errorMessage); // Afficher un pop-up en cas d'erreur
      }
    );
  }  

  onDeleteRole(): void {
    // Vous vous abonnez à l'Observable retourné par isAdminForAssociation
    this.isAdmin().subscribe(
      (isAdmin) => {
        if (!isAdmin) {
          this.errorMessage = 'Vous n\'êtes pas autorisé à supprimer un role.';
          
          // Affichage du message d'erreur dans une fenêtre pop-up (alert)
          alert(this.errorMessage); // Affiche un pop-up avec le message
          return;
        }
  
        // Si l'utilisateur est admin, continuer la navigation
        this.router.navigate(['/deleteRole']);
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
