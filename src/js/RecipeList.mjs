import { renderListWithTemplate } from "./utils.mjs";

function recipeCardTemplate(recipe) {
  return `<li class="recipe-card">
    <a href="/recipe_details/index.html?id=${recipe.idMeal}">
      <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" loading="lazy">
      <h2 class="card__name">${recipe.strMeal}</h2>
      <p class="card__category">${recipe.strCategory || ""}</p>
      <p class="card__area">${recipe.strArea || ""}</p>
    </a>
  </li>`;
}

export default class RecipeList {
  constructor(name, dataSource, listElement) {
    this.name = name;
    this.dataSource = dataSource;
    this.listElement = listElement;
  }

  async init() {
    const list = await this.dataSource.getData(this.name);
    this.renderList(list);
  }

  renderList(list) {
    renderListWithTemplate(
      recipeCardTemplate,
      this.listElement,
      list,
      "afterbegin",
      true,
    );
  }
}
