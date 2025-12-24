import { Routes } from '@angular/router';
import { SettingsComponent } from './features/settings/settings';
import { IngredientsComponent } from './features/ingredient/ingredients';
import { RecipesComponent } from './features/recipe/recipes';
import { PumpsComponent } from './features/pump/pumps';
import { RecipeComponent } from './features/recipe/recipe';
import { CreateRecipeComponent } from './features/recipe/create/create-recipe';
import { PrepareComponent } from './features/recipe/prepare/prepare';

export const routes: Routes = [
  { path: 'settings', component: SettingsComponent },
  { path: 'ingredients', component: IngredientsComponent },
  { path: 'recipes', component: RecipesComponent },
  { path: 'recipes/create', component: CreateRecipeComponent },
  { path: 'recipes/:id', component: RecipeComponent },
  { path: 'recipes/prepare/:id', component: PrepareComponent },
  { path: 'pumps', component: PumpsComponent }
];
