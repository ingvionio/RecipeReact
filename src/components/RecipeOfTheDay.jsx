import { useContext } from "react";
import { RecipesContext } from "../context/RecipesContext";

export const RecipeOfTheDay = () => {
  const { recipes, todayRecipeId } = useContext(RecipesContext);
  const recipe = recipes.find(r => r.id === todayRecipeId);
  return (
    <section>
      <h2>Рецепт на сегодня</h2>
      {recipe ? (
        <div>
          <b>{recipe.title}</b>
          <div>{recipe.description}</div>
        </div>
      ) : (
        <p>Рецепт пока не выбран.</p>
      )}
    </section>
  );
};
