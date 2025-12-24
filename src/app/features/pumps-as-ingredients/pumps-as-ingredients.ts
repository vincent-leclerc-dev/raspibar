import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PumpsAsIngredientsService } from './pumps-as-ingredients.service';
import { CommonModule } from '@angular/common';
import { PumpAsIngredient } from './pumps-as-ingredients.model';
import { IngredientService } from '../ingredient/ingredient.service';

@Component({
  selector: 'app-pumps-as-ingredients',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './pumps-as-ingredients.html'
})
export class PumpsAsIngredientsComponent {
  private pumpsAsIngredientsService = inject(PumpsAsIngredientsService);

  private ingredientService = inject(IngredientService);

  private fb = inject(FormBuilder);

  protected pumpsAsIngredients = this.pumpsAsIngredientsService.getPumpsAsIngredients();
  protected ingredients = this.ingredientService.getIngredients();
  protected editMode = signal(false);

  protected pumpsAsIngredientsNames = computed(() => {
    return this.pumpsAsIngredients().map(pumpAsIngredient => {
      const ingredient = this.ingredients().find(ingredient => ingredient.id === pumpAsIngredient.ingredientId);
      return {
        ...pumpAsIngredient,
        ingredientName: ingredient?.name ?? 'n/a'
      };
    });
  });

  pumpAsIngredientForm = this.fb.group({
    pumpId: [null as string | null],
    ingredientId: ['', Validators.required],
  });

  protected savePumpAsIngredient() {
    if (this.pumpAsIngredientForm.valid) {
      const formValue = this.pumpAsIngredientForm.value;
      const pumpAsIngredient = {
        pumpId: formValue.pumpId ?? '',
        ingredientId: formValue.ingredientId ?? '',
      };

      if (pumpAsIngredient.pumpId !== '') {
        this.pumpsAsIngredientsService.updatePumpAsIngredient(pumpAsIngredient);
      }
    }
    this.pumpAsIngredientForm.reset();
  }

  protected editPumpAsIngredient(pumpAsIngredient: PumpAsIngredient) {
    this.editMode.set(true);
    const formValue = {
      pumpId: pumpAsIngredient.pumpId,
      ingredientId: pumpAsIngredient.ingredientId,
    };
    this.pumpAsIngredientForm.setValue(formValue);
  }
}
