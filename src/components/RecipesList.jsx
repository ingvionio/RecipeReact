import { useContext } from "react";
import { RecipesContext } from "../context/RecipesContext";

export const RecipesList = () => {
  const { recipes, deleteRecipe } = useContext(RecipesContext);

  return (
    <section>
      <h2>Список рецептов</h2>
      {recipes.length === 0 ? (
        <p>Пока рецептов нет.</p>
      ) : (
        <div className="recipe-list">
          {recipes.map((r) => (
            <div key={r.id} className="recipe-item">
              <div className="recipe-item__content">
                <div className="recipe-item__title">{r.title}</div>
                <div className="recipe-item__description">{r.description}</div>
              </div>
              <button className="button-delete" onClick={() => deleteRecipe(r.id)}>
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
