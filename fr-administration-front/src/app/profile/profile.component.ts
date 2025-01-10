import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: false,
  
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})

export class ProfileComponent implements OnInit {
  username: string = 'John Doe';
  email: string = 'johndoe@example.com';
  age: number = 30;

  constructor() {}

  ngOnInit(): void {}

  // Méthode pour sauvegarder les informations mises à jour
  saveProfile(): void {
    console.log('Profil mis à jour avec :', {
      username: this.username,
      email: this.email,
      age: this.age,
    });
  }
}