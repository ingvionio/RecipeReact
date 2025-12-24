import { useState, useEffect } from "react";
import {
  getRecipesFromLocalStorage,
  setRecipesToLocalStorage,
  getTodayRecipeIdFromLocalStorage,
  setTodayRecipeIdToLocalStorage
} from "../services/LocalStorage";
import { Recipe } from "../entities/Recipe";

export const useRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [todayRecipeId, setTodayRecipeIdState] = useState(null);

  useEffect(() => {
    const loadedRecipes = getRecipesFromLocalStorage();
    setRecipes(loadedRecipes);
    const loadedTodayId = getTodayRecipeIdFromLocalStorage();
    setTodayRecipeIdState(loadedTodayId);
  }, []);

  const createRecipe = (title, description) => {
    const newRecipe = new Recipe(new Date().getTime(), title, description);
    const newRecipes = recipes.concat([newRecipe]);
    setRecipesToLocalStorage(newRecipes);
    setRecipes(newRecipes);
  };

  const pickTodayRecipeRandom = () => {
    if (recipes.length === 0) return;
    const idx = Math.floor(Math.random() * recipes.length);
    const id = recipes[idx].id;
    setTodayRecipeIdToLocalStorage(id);
    setTodayRecipeIdState(id);
  };

  return {
    recipes,
    createRecipe,
    todayRecipeId,
    pickTodayRecipeRandom,
  };
};
