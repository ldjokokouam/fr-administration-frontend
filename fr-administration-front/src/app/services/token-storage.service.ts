import { Injectable } from '@angular/core';

const TOKEN_KEY = 'token';
const USERNAME_KEY = 'username';
const IS_LOGGED_IN = 'isLoggedIn';
const IS_LOGGED = 'true';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  
  public clear(): void {
    localStorage.clear();
  }

  public save(token: string): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(IS_LOGGED_IN);
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(IS_LOGGED_IN, IS_LOGGED);
  }

  public getToken(): string {
    const token = localStorage.getItem(TOKEN_KEY);
    return token === null ? '' : token;
  }

  public isLogged(): boolean {
    return Boolean(localStorage.getItem(IS_LOGGED_IN));
  }

  // Méthode pour extraire l'ID utilisateur depuis le token (si le token est un JWT)
  public getUserId(): string | null {
    const token = this.getToken();
    if (!token) {
      console.error('Echec de récupération du token')
      return null;
    }

    try {
      // Décoder le payload du JWT (token est sous forme 'header.payload.signature')
      const payload = JSON.parse(atob(token.split('.')[1])); // Décoder le payload du token
      return payload ? payload.username : null; // Extraire l'ID utilisateur depuis le payload
    } catch (e) {
      console.error('Erreur de décodage du token JWT', e);
      return null; // Si une erreur se produit lors du décodage
    }
  }
}
