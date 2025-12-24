import { createContext } from "react";

export const RecipesContext = createContext({
  recipes: [],
  createRecipe: () => {},
  deleteRecipe: () => {},
  todayRecipeId: null,
  pickTodayRecipeRandom: () => {}
});
