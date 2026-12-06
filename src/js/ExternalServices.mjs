const baseURL = "https://www.themealdb.com/api/json/v1/1/";

// Convert API response to JSON and handle errors
async function convertToJson(res) {
  const jsonResponse = await res.json();

  if (res.ok) {
    return jsonResponse;
  } else {
    throw { name: "servicesError", message: jsonResponse };
  }
}

export default class ExternalServices {
  // Search recipes by name
  async getData(name) {
    const response = await fetch(
      `${baseURL}search.php?s=${encodeURIComponent(name)}`,
    );
    const data = await convertToJson(response);
    return data.meals || [];
  }

  // Find a recipe by ID
  async findRecipeById(id) {
    const response = await fetch(`${baseURL}lookup.php?i=${id}`);
    const data = await convertToJson(response);
    return data.meals ? data.meals[0] : null;
  }
}
