import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router'; // Pour récupérer les paramètres d'URL
import { ApiHelperService } from '../api-helper.service';
import { TokenStorageService } from '../services/token-storage.service';

@Component({
  selector: 'app-user-profile',
  standalone: false,
  
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss'
})
export class UserProfileComponent implements OnInit {
  user: any = null; // Données de l'utilisateur
  errorMessage: string | null = null;
  associations: any = null; // Associations de l'utilisateur

  constructor(
    private api: ApiHelperService,
    private tokenStorageService: TokenStorageService,
    private route: ActivatedRoute // Injecter ActivatedRoute pour accéder aux paramètres URL
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  // Charger les données du profil utilisateur
  loadUserProfile(): void {
    // Récupérer l'ID de l'utilisateur à partir de l'URL
    const userId = this.route.snapshot.paramMap.get('id'); // Récupérer le paramètre 'id' depuis l'URL

    if (!userId) {
      this.errorMessage = 'Utilisateur non trouvé.';
      return;
    }

    // Utiliser l'API HelperService pour récupérer les données du profil utilisateur
    this.api.get({ endpoint: `/users/${userId}` }).then(
      (response) => {
        this.user = response; // Assigner les données utilisateur reçues
        console.log(this.user);
      },
      (error) => {
        console.error('Erreur lors de la récupération du profil utilisateur', error);
        this.errorMessage = 'Impossible de charger les données utilisateur.';
      }
    );

    // Utiliser l'API pour récupérer les associations dont fait partie l'utilisateur
    this.api.get({ endpoint: `/associations/${userId}/associations`}).then(
      (response) => {
        this.associations = response; // Assigner les associations
        console.log(this.associations);
      },
      (error) => {
        console.error('Erreur lors de la récupération des associations utilisateur', error);
        this.errorMessage = 'Impossible de charger les associations utilisateur.';
      }
    )
  }
}
