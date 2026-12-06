import { loadHeaderFooter } from "./utils.mjs";
import ExternalServices from "./ExternalServices.mjs";
import RecipeList from "./RecipeList.mjs";

// Load the shared header and footer
loadHeaderFooter();

const dataSource = new ExternalServices();
const listElement = document.querySelector(".recipe-list");

async function loadFeaturedRecipes() {
  const recipes = await dataSource.getData("chicken");

  const recipeList = new RecipeList("chicken", dataSource, listElement);

  recipeList.renderList(recipes.slice(0, 3));
}

loadFeaturedRecipes();
