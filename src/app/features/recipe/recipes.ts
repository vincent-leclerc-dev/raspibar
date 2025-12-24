import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { IngredientService } from '../ingredient/ingredient.service';
import { RecipeService } from './recipe.service';
import { RouterLink } from '@angular/router';
import { RecipeComponent } from './recipe';

@Component({
  selector: 'app-recipes',
  imports: [ReactiveFormsModule, RouterLink, RecipeComponent],
  templateUrl: './recipes.html'
})
export class RecipesComponent {
  selectedTab = signal<'recipes' | 'recipe-form'>('recipes');

  private recipeService = inject(RecipeService);

  private ingredientService = inject(IngredientService);

  ingredients = this.ingredientService.getIngredients();

  recipes = this.recipeService.getRecipes();

  protected getIngredientName(ingredientId: string) {
    const ingredient = this.ingredients().find(ingredient => ingredient.id === ingredientId);
    return ingredient?.name ?? '-';
  }

}
