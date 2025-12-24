import { RecipeOfTheDay } from './components/RecipeOfTheDay.jsx';
import { NewRecipeForm } from './components/NewRecipeForm.jsx';
import { RecipesList } from './components/RecipesList.jsx';
import { PickTodayButton } from './components/PickTodayButton.jsx';
import { RecipesContext } from './context/RecipesContext.jsx';
import { useRecipes } from './data/hooks/useRecipes.js';

function App() {
  const { recipes, createRecipe, deleteRecipe, todayRecipeId, pickTodayRecipeRandom } = useRecipes();

  return (
    <RecipesContext.Provider value={{ recipes, createRecipe, deleteRecipe, todayRecipeId, pickTodayRecipeRandom }}>
      <div className="wrapper">
        <div className="root">
          <div className="root__content">
            <div className="todo-items">
              <RecipeOfTheDay />
              <PickTodayButton />
              <NewRecipeForm />
              <RecipesList />
            </div>
          </div>
        </div>
      </div>
    </RecipesContext.Provider>
  );
}

export default App;
