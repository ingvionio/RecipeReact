import { useContext, useState } from "react";
import { RecipesContext } from "../context/RecipesContext";

export const NewRecipeForm = () => {
  const { createRecipe } = useContext(RecipesContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    createRecipe(title.trim(), description.trim());
    setTitle("");
    setDescription("");
  };

  return (
    <section>
      <h2>Добавить рецепт</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Название рецепта"
          style={{width: "100%",marginBottom:8,padding:6}}
        />
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Ингредиенты / описание"
          style={{width: "100%",marginBottom:8,padding:6,minHeight:42}}
        />
        <button type="submit">Добавить</button>
      </form>
    </section>
  );
};
