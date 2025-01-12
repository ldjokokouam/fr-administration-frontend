import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom, Observable } from 'rxjs';
import { Router } from '@angular/router';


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
    private http: HttpClient,
    private router: Router
) {}

  ngOnInit() {
    console.log("AssociationsListComponent initialized!");
    this.loadAssociations();  
  }

  loadAssociations(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/associations/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }

  onAddAssociation(): void {
    this.router.navigate(['/addAssociation']);
    console.log("Add association clicked!");
  }

  onUpdateAssociation(): void {
    this.router.navigate(['/modifierAssociation']);
    console.log("Update association clicked!");
  }

  onDeleteAssociation(): void {
    this.router.navigate(['/deleteAssociation']);
    console.log("Delete association clicked!");
  }
  
}
