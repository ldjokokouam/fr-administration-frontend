import { Component, OnInit } from '@angular/core';
import { User } from '../users-list/users-list.component';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom, Observable } from 'rxjs';

// export class Association {
//   constructor(
//     public id: number, 
//     public users: User[], 
//     public name: string
//   ) {}
// }

// const associations: Association[] = [
//   new Association(
//     1,
//     [{
//         id: 1,
//         lastname: 'Doe',
//         firstname: 'John',
//         age: 23,
//         password: 'mdpJohn'
//       },
//       {
//         id: 2,
//         lastname: "Blanc",
//         firstname: "Jeanne",
//         age: 21,
//         password: "mdpJeanne"
//       }],'A1'),
//   new Association(
//     2,
//     [{
//         id: 2,
//         lastname: 'DRIDI',
//         firstname: 'Nourchene',
//         age: 23,
//         password: 'mdpN'
//       },
//       {
//         id: 2,
//         lastname: "DK",
//         firstname: "Léa",
//         age: 21,
//         password: "mdpL"
//       }],'A2')
// ]

@Component({
  selector: 'app-associations-list',
  standalone: false,
  
  templateUrl: './associations-list.component.html',
  styleUrl: './associations-list.component.scss'
})
export class AssociationsListComponent implements OnInit{
  displayedColumns: string[] = ['id', 'users', 'name'];
  dataSource: any[] = [];

  constructor(
    private http: HttpClient
) {}

  ngOnInit() {
    console.log("AssociationsListComponent initialized!");
    this.loadUsers();  
  }

  loadUsers(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/associations/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }

  
}
