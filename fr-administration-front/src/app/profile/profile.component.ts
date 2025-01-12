import { Component, OnInit } from '@angular/core';
import { ApiHelperService } from '../api-helper.service';
import { TokenStorageService } from '../services/token-storage.service'; // Pour récupérer l'ID de l'utilisateur connecté

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  user: any = null; // Données de l'utilisateur
  errorMessage: string | null = null;
  associations: any = null; // Association de l'utilisateur

  constructor(
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  // Charger les données du profil utilisateur
  loadUserProfile(): void {
    // Récupérer l'ID utilisateur depuis le token via le TokenStorageService
    const userId = this.tokenStorageService.getUserId();

    if (!userId) {
      this.errorMessage = 'Utilisateur non connecté ou token invalide.';
      return;
    }

    // Utiliser l'API HelperService pour récupérer les données du profil utilisateur
    this.api.get({ endpoint: `/users/${userId}` }).then(
      (response) => {
        this.user = response; // Assigner les données utilisateur reçues
        console.log(this.user)
      },
      (error) => {
        console.error('Erreur lors de la récupération du profil utilisateur', error);
        this.errorMessage = 'Impossible de charger les données utilisateur.';
      }
    );

    // Utiliser l'API pour récupérer les associations dont fait partit l'utilisateur
    this.api.get({ endpoint: `/associations/${userId}/associations`}).then(
      (response) => {
        this.associations = response; // Assigner les associations
        console.log(this.associations)
      },
      (error) => {
        console.error('Erreur lors de la récupération des associations utilisateur', error);
        this.errorMessage = 'Impossible de charger les associations utilisateur.';
      }
    )
  }
}