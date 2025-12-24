import { Component } from '@angular/core';
import { RecipeComponent } from '../recipe';

@Component({
  selector: 'app-recipes',
  imports: [RecipeComponent],
  templateUrl: './create-recipe.html'
})
export class CreateRecipeComponent {
}
