import { Component, inject, OnInit, signal } from '@angular/core';
import { IngredientQuantity, Recipe, Step } from './recipe.model';
import { ReactiveFormsModule } from '@angular/forms';
import { IngredientService } from '../ingredient/ingredient.service';
import { RecipeService } from './recipe.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Field, form } from '@angular/forms/signals';

@Component({
  selector: 'app-recipe',
  imports: [ReactiveFormsModule, Field],
  templateUrl: './recipe.html'
})
export class RecipeComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private recipeService = inject(RecipeService);
  private ingredientService = inject(IngredientService);

  ingredients = this.ingredientService.getIngredients();

  id = signal('');
  recipe = signal<Recipe | undefined>(undefined);

  recipeFormModel = signal<Recipe>({
    id: this.recipe()?.id ?? '',
    name: this.recipe()?.name ?? '',
    ingredients: this.recipe()?.ingredients ?? [],
    steps: this.recipe()?.steps ?? []
  })

  recipeFormSignal = form(this.recipeFormModel);

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id.set(params['id']);
    });

    if (typeof this.id() !== 'undefined') {
      this.recipeService.getRecipeById(this.id()).subscribe(res => {
        if (res) {
          this.recipeFormModel.set(res);
        }
      });
    }
  }

  protected addIngredient(): void {
    this.recipeFormModel.update(recipe => ({
      ...recipe,
      ingredients: [
        ...recipe.ingredients,
        {
          ingredientId: '',
          quantity: '0',
          unit: ''
        }
      ]
    }));
  }

  protected removeIngredient(index: number): void {
    this.recipeFormModel.update(recipe => ({
      ...recipe,
      ingredients: [
        ...recipe.ingredients.filter((_ingredient, i) => i !== index)
      ]
    }));
  }

  protected addStep(): void {
    this.recipeFormModel.update(recipe => ({
      ...recipe,
      steps: [
        ...recipe.steps,
        {
          stepNum: '',
          description: ''
        }
      ]
    }));
  }

  protected removeStep(index: number): void {
    this.recipeFormModel.update(recipe => ({
      ...recipe,
      steps: [
        ...recipe.steps.filter((_step, i) => i !== index)
      ]
    }));
  }

  protected getIngredientName(ingredientId: string): string {
    const ingredient = this.ingredients().find(ingredient => ingredient.id === ingredientId);
    return ingredient?.name ?? '-';
  }

  protected saveRecipe(): void {
    if (!this.recipeFormSignal().valid()) {
      return;
    }

    const formValue = this.recipeFormSignal().value();

    const recipe: Recipe = {
      id: formValue.id ?? '',
      name: formValue.name ?? '',
      ingredients: formValue.ingredients as IngredientQuantity[] ?? [],
      steps: formValue.steps as Step[] ?? []
    };

    if (recipe.id) {
      this.recipeService.updateRecipe(recipe).subscribe((res) => {
        if (res) {
          this.recipeFormSignal().reset();
          this.router.navigate(['/recipes']);
        }
      })
    } else {
      this.recipeService.createRecipe(recipe).subscribe((res) => {
        if (res) {
          this.recipeFormSignal().reset();
          this.router.navigate(['/recipes']);
        }
      })
    }
  }

  protected deleteRecipe(recipeId: string): void {
    this.recipeService.deleteRecipe(recipeId).subscribe((res) => {
      if (res) {
        this.recipeFormSignal().reset();
        this.router.navigate(['/recipes']);
      }
    });
  }

  protected cancelRecipe(): void {
    this.recipeFormSignal().reset();
    this.router.navigate(['/recipes']);
  }
}
