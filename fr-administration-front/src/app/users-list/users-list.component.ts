import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, lastValueFrom } from 'rxjs';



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

  constructor(
    private http: HttpClient,
    private router: Router
) {}

  ngOnInit() {
    console.log("UsersListComponent initialized!");
    this.loadUsers();  
  }

  loadUsers(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/users/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }
  
  onAddUser(): void {
    this.router.navigate(['/addUser']);
    console.log("Add user clicked!");
  }

  onDeleteUser(): void {
    this.router.navigate(['/deleteUser']);
    console.log("Delete user clicked!");
  }
}
