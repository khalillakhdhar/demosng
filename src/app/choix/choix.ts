import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-choix',
  imports: [],
  templateUrl: './choix.html',
  styleUrl: './choix.css',
})
export class Choix {
private route = inject(ActivatedRoute);
// constructor(private route:ActivatedRoute){} // les 2 sont correctes
id = this.route.snapshot.params['id'];
employees=[{id:1, name:'John Doe'},
{id:2, name:'Jane Doe'},
{id:3, name:'Bob Smith'}];


}
