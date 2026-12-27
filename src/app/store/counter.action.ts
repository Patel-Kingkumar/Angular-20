import { createAction } from "@ngrx/store";

// Counter -> feacture name
// Increment, Decrement, Reset -> action name
export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');   