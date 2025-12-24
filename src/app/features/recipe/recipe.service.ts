import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of, take, tap } from 'rxjs';

import { Recipe } from './recipe.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  private recipes = signal<Recipe[]>([]);

  constructor() {
    this.http.get<Recipe[]>('/api/recipes').pipe(
      takeUntilDestroyed(this.destroyRef),
      tap((res: Recipe[]) => {
        this.recipes.set(res);
      })
    ).subscribe();
  }

  getRecipes() {
    return this.recipes.asReadonly();
  }

  createRecipe(newRecipe: Recipe): Observable<Recipe | boolean> {
    return this.http.post<Recipe>(`/api/recipes`, newRecipe).pipe(
      take(1),
      tap((res: Recipe) => {
        console.log(res);
        if (res) {
          this.recipes.update(recipes => [...recipes, res])
        }
      }),
      catchError((error: unknown) => {
        console.error('Error creating recipe:', error);
        return of(false);
      })
    )
  }

  getRecipeById(recipeId: string): Observable<Recipe | undefined> {
    return this.http.get<Recipe | undefined>(`/api/recipes?recipeId=${recipeId}`).pipe(
      take(1),
      tap((recipe: Recipe | undefined) => {
        console.log(recipe);
      }),
      catchError((error: unknown) => {
        console.log(error)
        console.error('Error get recipe by id:', error);
        return of(undefined);
      })
    )
  }

  updateRecipe(updatedRecipe: Recipe): Observable<Recipe | boolean> {
    return this.http.patch<Recipe>(`/api/recipes?recipeId=${updatedRecipe.id}`, updatedRecipe).pipe(
      take(1),
      tap((res: any) => {
        this.recipes.update(recipes =>
          recipes.map(recipe => (recipe.id === updatedRecipe.id ? updatedRecipe : recipe))
        );
      }),
      catchError((error: unknown) => {
        console.error('Error creating recipe:', error);
        return of(false);
      })
    )
  }

  deleteRecipe(recipeId: string): Observable<string | boolean> {
    return this.http.delete<string>(`/api/recipes?recipeId=${recipeId}`).pipe(
      take(1),
      tap((res: string) => {
        if (!res || res !== 'deleted') {
          return of(false);
        }

        this.recipes.update(recipes => recipes.filter(recipe => recipe.id !== recipeId));
        return of(true);
      }),
      catchError((error: unknown) => {
        console.error('Error deleting recipe:', error);
        return of(false);
      })
    )
  }
}
