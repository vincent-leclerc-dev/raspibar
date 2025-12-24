import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { take, tap } from 'rxjs';
import { PumpAsIngredient } from './pumps-as-ingredients.model';

@Injectable({
  providedIn: 'root'
})
export class PumpsAsIngredientsService {
  private http = inject(HttpClient);
  private pumpsAsIngredients = signal<PumpAsIngredient[]>([]);
  private destroyRef = inject(DestroyRef);

  constructor() {
    this.http.get<PumpAsIngredient[]>('/api/pumps-as-ingredients').pipe(
      takeUntilDestroyed(this.destroyRef),
      tap((pumpsAsIngredients: PumpAsIngredient[]) => {
        this.pumpsAsIngredients.set(pumpsAsIngredients);
      })
    ).subscribe();
  }

  getPumpsAsIngredients() {
    return this.pumpsAsIngredients.asReadonly();
  }

  updatePumpAsIngredient(updatedPumpAsIngredient: PumpAsIngredient) {
    this.http.patch<PumpAsIngredient>(`/api/pumps-as-ingredients?pumpId=${updatedPumpAsIngredient.pumpId}&ingredientId=${updatedPumpAsIngredient.ingredientId}`, updatedPumpAsIngredient).pipe(
      take(1),
      tap((pumpAsIngredient: PumpAsIngredient) => {
        console.log(pumpAsIngredient);
        this.pumpsAsIngredients.update(pumpsAsIngredients =>
          pumpsAsIngredients.map(pumpAsIngredient => (pumpAsIngredient.pumpId === updatedPumpAsIngredient.pumpId ? updatedPumpAsIngredient : pumpAsIngredient))
        );

      })
    ).subscribe();
  }

}
