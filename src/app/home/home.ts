import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  count=signal(0);
  doubleCount=computed(() => this.count() * 2);
/*
count=0;
doubleCount=0;
calculerDouble()
{
this.doubleCount=this.count*2;
}
chaque action de changement de count doit appeler calculerDouble() pour mettre à jour doubleCount
*/
increment()
{
this.count.update(c => c + 1); // pas d'accés directe en ecriture
// on utilise une fonction de mise à jour qui reçoit la valeur actuelle et retourne la nouvelle valeur
}
decrement()
{
this.count.update(c => c - 1);
}
reset()
{
this.count.set(0);

}

}
