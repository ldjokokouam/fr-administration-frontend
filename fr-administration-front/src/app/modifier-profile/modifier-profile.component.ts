import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiHelperService } from '../api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';


@Component({
  selector: 'app-modifier-profile',
  standalone: false,
  
  templateUrl: './modifier-profile.component.html',
  styleUrl: './modifier-profile.component.scss'
})

export class ModifierProfileComponent implements OnInit {
  user: any = { firstname: '', lastname: '', age: null, password: '' }; // Initialisation du profil

  constructor(
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  // Charger les données utilisateur depuis le Token
  loadUserProfile(): void {
    const userId = this.tokenStorageService.getUserId();

    if (!userId) {
      alert('Utilisateur non connecté.');
      this.router.navigate(['/login']); // Rediriger vers la page de connexion si non connecté
      return;
    }

    this.api.get({ endpoint: `/users/${userId}` }).then(
      (response) => {
        this.user = response; // Assigner les données utilisateur reçues
      },
      (error) => {
        console.error('Erreur lors de la récupération du profil utilisateur', error);
      }
    );
  }

  // Gérer la soumission du formulaire
  onSubmit(): void {
    const userId = this.tokenStorageService.getUserId();

    if (!userId) {
      alert('Utilisateur non connecté.');
      return;
    }
    if (this.user.age < 1 || this.user.age > 80) {
      alert('L\'âge doit être compris entre 1 et 80.');
      return;
    }
    

    // Envoi des données au serveur pour mise à jour du profil
    this.api.put({ endpoint: `/users/${userId}`, data: this.user }).then(
      (response) => {
        alert('Profil mis à jour avec succès!');
        this.router.navigate(['/profile']); // Redirection vers la page de profil après modification
      },
      (error) => {
        console.error('Erreur lors de la mise à jour du profil', error);
        alert('Erreur lors de la mise à jour du profil.');
      }
    );
  }
}
