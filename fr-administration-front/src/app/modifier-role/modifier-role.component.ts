import { Component } from '@angular/core';
import { ApiHelperService } from '../api-helper.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-modifier-role',
  standalone: false,
  
  templateUrl: './modifier-role.component.html',
  styleUrl: './modifier-role.component.scss'
})
export class ModifierRoleComponent {
  constructor(
    private router: Router,
    private api: ApiHelperService
) {}

  ngOnInit() {  
  }

  onSubmit(): void {
    const name: string = (document.getElementById('name') as HTMLInputElement).value;
    const idUser: string = (document.getElementById('idUser') as HTMLInputElement).value;
    const idAssociation: string = (document.getElementById('idAssociation') as HTMLInputElement).value;
    console.log(name, +idUser, +idAssociation);
    
    // Envoi des données à l'API
    this.api.put({ endpoint: `/roles/${+idUser}/${+idAssociation}`, data: { name } })
      .then(response => {
        console.log('Role updated successfully', response);

        // Rediriger vers la liste des roles ou un autre écran
        this.router.navigate(['/roles']);
      })
      .catch(error => {
        console.error('Error adding a', error);
        alert('An error occurred while adding the role');
      });
  }
}
