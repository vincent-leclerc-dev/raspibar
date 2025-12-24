import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { take, tap } from 'rxjs';

import { Ingredient } from './ingredient.model';

@Injectable({
  providedIn: 'root'
})
export class IngredientService {
  private http = inject(HttpClient);
  private ingredients = signal<Ingredient[]>([]);
  private destroyRef = inject(DestroyRef);

  constructor() {
    this.http.get<Ingredient[]>('/api/ingredients').pipe(
      takeUntilDestroyed(this.destroyRef),
      tap((res: Ingredient[]) => {
        this.ingredients.set(res);
      })
    ).subscribe();
  }

  getIngredients() {
    return this.ingredients.asReadonly();
  }

  updateIngredient(updatedIngredient: Ingredient) {
    this.ingredients.update(ingredients =>
      ingredients.map(ingredient => (ingredient.id === updatedIngredient.id ? updatedIngredient : ingredient))
    );

    this.http.patch<any>(`/api/ingredients?ingredientId=${updatedIngredient.id}`, updatedIngredient).pipe(
      take(1),
      tap((res: any) => {
        console.log(res);
      })
    ).subscribe();
  }

  createIngredient(newIngredient: Ingredient) {
    this.http.post<Ingredient>(`/api/ingredients`, newIngredient).pipe(
      take(1),
      tap((res: Ingredient) => {
        console.log(res);
        if (res) {
          this.ingredients.update(ingredients => [...ingredients, res])
        }
      })

    ).subscribe();
  }

  deleteIngredient(ingredientId: string) {
    this.http.delete<string>(`/api/ingredients?ingredientId=${ingredientId}`).pipe(
      take(1),
      tap((res: string) => {
        console.log(res);
        if (res && res === 'deleted') {
          this.ingredients.update(ingredients => ingredients.filter(ingredient => ingredient.id !== ingredientId))
        }
      })

    ).subscribe();
  }

}
