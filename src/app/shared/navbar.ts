import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="bg-neutral-900 flex items-center justify-between px-4 h-16 drop-shadow-xl drop-shadow-black/80">
      <h1 class="ml-2 text-2xl font-bold"><a class="hover:text-white" routerLink="/">{{title()}}</a></h1>
      <ul class="mr-2 flex gap-x-4">
              <li><a class="hover:text-lime-400" routerLinkActive="text-lime-400" routerLink="/recipes">Cocktails</a></li>
        <li><a class="hover:text-lime-400" routerLinkActive="text-lime-400" routerLink="/ingredients">Ingrédients</a></li>
              <li><a class="hover:text-lime-400" routerLinkActive="text-lime-400" routerLink="/settings">Paramètres</a></li>
      </ul>
    </nav>
  `,
  imports: [RouterLink, RouterLinkActive]
})
export class NavbarComponent {
  title = input('Raspibar');
}
