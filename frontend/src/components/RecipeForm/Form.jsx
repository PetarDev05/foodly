// dependencies
import { useState } from "react";

// components
import IngredientsInput from "./IngredientsInput.jsx";

// hooks
import useRecipeCreation from "../../hooks/useRecipeCreation.jsx";

const Form = () => {
  const { createRecipe, error, disabled } = useRecipeCreation();
  const [recipeData, setRecipeData] = useState({
    name: "",
    category: "",
    ingredients: [],
    preparation: "",
    image: "recipe.jpg"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecipeData({ ...recipeData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createRecipe(recipeData);
    setRecipeData({
      name: "",
      category: "",
      ingredients: [],
      preparation: "",
      image: "recipe.jpg",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="absolute w-[90%] min-[530px]:w-[500px] top-1/2 left-1/2 -translate-1/2 bg-(--white) shadow-[0px_0px_3px_var(--gray)] p-5 rounded-lg flex flex-col items-center justify-between gap-5 text-(--text)"
    >
      <p className="text-xl text-(--primary) font-semibold">
        Create new recipe
      </p>
      <input
        type="text"
        value={recipeData.name}
        onChange={handleChange}
        name="name"
        className="w-full bg-(--light-gray) py-2 px-3 rounded-full border-2 focus:border-(--primary) outline-none border-transparent"
        placeholder="Enter recipe name"
      />
      <select
        className="w-full bg-(--light-gray) py-2 px-3 rounded-full appearance-none cursor-pointer border-2 focus:border-(--primary) outline-none border-transparent"
        onChange={handleChange}
        name="category"
      >
        <option value="" hidden>
          Chose category
        </option>
        <option value="snacks">Snacks</option>
        <option value="desserts">Desserts</option>
        <option value="main-dishes">Main dishes</option>
        <option value="soups-stews">Soups & stews</option>
        <option value="salads">Salads</option>
      </select>
      <label
        htmlFor="file"
        className="w-full bg-(--light-gray) py-2 px-3 rounded-full text-(--text) border-2 focus:border-(--primary) outline-none border-transparent"
      >
        Choose image
      </label>
      <input id="file" type="file" className="hidden" />
      <IngredientsInput recipeData={recipeData} setRecipeData={setRecipeData} />
      <textarea
        className="w-full bg-(--light-gray) py-2 px-3 rounded-xl text-(--text) border-2 focus:border-(--primary) outline-none border-transparent"
        placeholder="Recipe preparation . . ."
        name="preparation"
        value={recipeData.preparation}
        onChange={handleChange}
      ></textarea>

      <button
        disabled={disabled}
        className="w-full bg-(--primary) text-(--white) py-2 rounded-full cursor-pointer"
      >
        Create
      </button>
      {error && (
        <p className="w-full border border-red-500 py-1 text-center rounded-lg bg-red-100 text-red-500">
          {error}
        </p>
      )}
    </form>
  );
};

export default Form;
