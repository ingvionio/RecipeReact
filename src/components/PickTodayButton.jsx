import { useContext } from "react";
import { RecipesContext } from "../context/RecipesContext";

export const PickTodayButton = () => {
  const { pickTodayRecipeRandom, recipes } = useContext(RecipesContext);
  return (
    <section>
      <button onClick={pickTodayRecipeRandom} disabled={recipes.length === 0}>
        Выбрать рецепт на сегодня
      </button>
    </section>
  );
};
