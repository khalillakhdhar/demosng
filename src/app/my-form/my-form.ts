import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../interfaces/user';

@Component({
  selector: 'app-my-form',
  imports: [FormsModule],
  templateUrl: './my-form.html',
  styleUrl: './my-form.css',
})
export class MyForm {
user:User={} as User; // initialisation d'un objet vide de type User


constructor(public router:Router){}
goHome()
{
this.router.navigate(['/home']);
}


}
