import { Form, FormArray, FormControl, FormGroup } from "@angular/forms";

export interface IngredientQuantity {
  ingredientId: string;
  quantity: string;
  unit: string;
}

export interface Step {
  stepNum: string,
  description: string,
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: IngredientQuantity[];
  steps: Step[];
}

export type IngredientQuantityForm = {
  ingredientId: FormControl<string>;
  quantity: FormControl<number>;
  unit: FormControl<string>;
};

export type StepForm = {
  stepNum: FormControl<string>,
  description: FormControl<string>,
}

export type RecipeForm = {
  id: FormControl<string>,
  name: FormControl<string>,
  ingredients: FormArray<FormGroup<IngredientQuantityForm>>,
  steps: FormArray<FormGroup<StepForm>>,
}
