import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { lastValueFrom, Observable } from 'rxjs';

@Component({
  selector: 'app-add-association',
  standalone: false,
  
  templateUrl: './add-association.component.html',
  styleUrl: './add-association.component.scss'
})
export class AddAssociationComponent implements OnInit {
  
  dataSource: any[] = [];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onSubmit(): void {}
  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    const request: Observable<any> = this.http.get('http://localhost:3000/users/all', { observe: 'response' });
    lastValueFrom(request).then(response => this.dataSource = response.body);    
  }
}
