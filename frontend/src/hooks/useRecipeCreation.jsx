// dependencies
import { useState } from "react";

const useRecipeCreation = () => {
  const [error, setError] = useState("");
  const [disabled, setDisabled] = useState(false);
  const createRecipe = async (recipeData) => {
    const url = "http://localhost:8000/api/recipes/form/new";
    const options = {
      method: "POST",
      body: JSON.stringify(recipeData),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    };
    const response = await fetch(url, options);
    const json = await response.json();
    if (!response.ok) {
      setError(json.message);
      setDisabled(false);
      return;
    }
  };

  return { createRecipe, error, disabled };
};

export default useRecipeCreation;
