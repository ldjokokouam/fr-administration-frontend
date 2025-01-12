import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { lastValueFrom, Observable } from 'rxjs';

@Component({
  selector: 'app-roles-list',
  standalone: false,
  
  templateUrl: './roles-list.component.html',
  styleUrl: './roles-list.component.scss'
})
export class RolesListComponent {
  displayedColumns: string[] = ['id', 'name', 'idUser', 'idAssociation'];

  // dataSource = users;
  dataSource: any[] = []; // Tableau des utilisateurs récupérés

  constructor(
    private http: HttpClient,
    private router: Router
) {}

  ngOnInit() {
    console.log("UsersListComponent initialized!");
    this.loadRoles();  
  }

  loadRoles(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/roles/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }
}
