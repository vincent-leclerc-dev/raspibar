import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IngredientService } from './ingredient.service';
import { Ingredient } from './ingredient.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pumps',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ingredients.html'
})
export class IngredientsComponent {
  private ingredientService = inject(IngredientService);
  private fb = inject(FormBuilder);

  ingredients = this.ingredientService.getIngredients();

  ingredientForm = this.fb.group({
    id: [null as string | null],
    name: ['', Validators.required],
  });

  protected saveIngredient() {
    if (this.ingredientForm.valid) {
      const formValue = this.ingredientForm.value;
      const ingredient = {
        id: formValue.id ?? '',
        name: formValue.name ?? '',
      };

      if (ingredient.id !== '') {
        this.ingredientService.updateIngredient(ingredient);
      } else {
        this.ingredientService.createIngredient(ingredient);
      }
    }
    this.ingredientForm.reset();
  }

  protected deleteIngredient() {
    if (this.ingredientForm.valid) {
      const formValue = this.ingredientForm.value;

      if (formValue.id) {
        this.ingredientService.deleteIngredient(formValue.id);
      }
    }
    this.ingredientForm.reset();
  }


  protected editIngredient(ingredient: Ingredient) {
    this.ingredientForm.setValue(ingredient);
  }

}
