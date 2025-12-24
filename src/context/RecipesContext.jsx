import { createContext } from "react";

export const RecipesContext = createContext({
  recipes: [],
  createRecipe: () => {},
  todayRecipeId: null,
  pickTodayRecipeRandom: () => {}
});
