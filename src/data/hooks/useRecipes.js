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

  const deleteRecipe = (idToDelete) => {
    const newRecipes = recipes.filter(r => r.id !== idToDelete);
    setRecipesToLocalStorage(newRecipes);
    setRecipes(newRecipes);

    if (todayRecipeId === idToDelete) {
      setTodayRecipeIdState(null);
      setTodayRecipeIdToLocalStorage(null);
    }
  };

  const pickTodayRecipeRandom = () => {
    if (recipes.length === 0) return;
    
    if (recipes.length === 1) {
      const id = recipes[0].id;
      setTodayRecipeIdToLocalStorage(id);
      setTodayRecipeIdState(id);
      return;
    }

    let newRecipe;
    do {
      const idx = Math.floor(Math.random() * recipes.length);
      newRecipe = recipes[idx];
    } while (newRecipe.id === todayRecipeId);

    setTodayRecipeIdToLocalStorage(newRecipe.id);
    setTodayRecipeIdState(newRecipe.id);
  };

  return {
    recipes,
    createRecipe,
    deleteRecipe,
    todayRecipeId,
    pickTodayRecipeRandom,
  };
};
