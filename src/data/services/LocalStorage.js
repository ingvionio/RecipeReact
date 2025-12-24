import { Recipe } from "../entities/Recipe";

const RECIPES_LOCAL_STORAGE_KEY = 'RECIPES_LOCAL_STORAGE_KEY';
const TODAY_RECIPE_ID_KEY = 'TODAY_RECIPE_ID_KEY';

const defaultRecipes = [
  new Recipe(1, 'Паста с томатным соусом', 'Спагетти, томаты, чеснок, оливковое масло, базилик.'),
  new Recipe(2, 'Овсянка с фруктами', 'Овсяные хлопья, молоко или вода, банан, яблоко, мёд.'),
];

export const getRecipesFromLocalStorage = () => {
  const rawData = localStorage.getItem(RECIPES_LOCAL_STORAGE_KEY);
  if (!rawData) return defaultRecipes;
  const data = JSON.parse(rawData);
  if (!Array.isArray(data)) return defaultRecipes;
  return data.map(item => new Recipe(item.id, item.title, item.description));
};

export const setRecipesToLocalStorage = (recipes) => {
  localStorage.setItem(RECIPES_LOCAL_STORAGE_KEY, JSON.stringify(recipes));
};

export const getTodayRecipeIdFromLocalStorage = () => {
  const id = localStorage.getItem(TODAY_RECIPE_ID_KEY);
  return id ? Number(id) : null;
};

export const setTodayRecipeIdToLocalStorage = (id) => {
  localStorage.setItem(TODAY_RECIPE_ID_KEY, String(id));
};
