import { Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipeService } from '../recipe.service';
import { IngredientService } from '../../ingredient/ingredient.service';
import { Recipe } from '../recipe.model';
import { GpioService } from '../../gpio/gpio.service';
import { PumpsAsIngredientsService } from '../../pumps-as-ingredients/pumps-as-ingredients.service';
import { PumpService } from '../../pump/pump.service';

@Component({
  selector: 'app-prepare',
  imports: [ReactiveFormsModule],
  templateUrl: './prepare.html'
})
export class PrepareComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private recipeService = inject(RecipeService);
  private ingredientService = inject(IngredientService);
  private pumpsAsIngredientsService = inject(PumpsAsIngredientsService);
  private pumpService = inject(PumpService);
  private gpioService = inject(GpioService);

  ingredients = this.ingredientService.getIngredients();
  protected pumpsAsIngredients = this.pumpsAsIngredientsService.getPumpsAsIngredients();

  id = signal('');
  recipe = signal<Recipe | undefined>(undefined);

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id.set(params['id']);
    });

    if (typeof this.id() !== 'undefined') {
      this.recipeService.getRecipeById(this.id()).subscribe(res => {
        if (res) {
          this.recipe.set(res);
        }
      });
    }
  }

  protected getIngredientName(ingredientId: string): string {
    const ingredient = this.ingredients().find(ingredient => ingredient.id === ingredientId);
    return ingredient?.name ?? '-';
  }

  protected startRecipe(): void {

    const pumpOutflow = 7; //cl => 60 sec

    console.log(this.recipe()?.ingredients);

    const items = this.recipe()?.ingredients.map(ingredient => {
      const pumpsAsIngredient = this.pumpsAsIngredients().find(pumpAsIngredient => {
        return pumpAsIngredient.ingredientId === ingredient.ingredientId
      });

      return pumpsAsIngredient ? {
        ...ingredient,
        gpioId: this.pumpService.getGpio(pumpsAsIngredient.pumpId) ?? undefined,
        during: Math.round(parseInt(ingredient.quantity) * 60 / pumpOutflow)
      } : undefined;

    }).filter(pump => pump !== undefined);

    console.log(items);

    if (!items) {
      return;
    }

    items.forEach(item => {
      this.gpioService.activateGpio(item.gpioId, item.during).subscribe();
    });
  }

  protected cancelRecipe(): void {
    this.router.navigate(['/recipes']);
  }
}
