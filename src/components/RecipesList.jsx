import { useContext } from "react";
import { RecipesContext } from "../context/RecipesContext";

export const RecipesList = () => {
  const { recipes } = useContext(RecipesContext);

  return (
    <section>
      <h2>Список рецептов</h2>
      {recipes.length === 0 ? (
        <p>Пока рецептов нет.</p>
      ) : (
        <ul>
          {recipes.map((r) => (
            <li key={r.id}>
              <b>{r.title}</b>
              <div>{r.description}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
