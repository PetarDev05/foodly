// dependencies
import { useState } from "react";

// components
import IngredientsInput from "./IngredientsInput.jsx";

// hooks
import useRecipesContext from "../../hooks/useRecipesContext.jsx";
import useUsersContext from "../../hooks/useUsersContext.jsx";
import useAuthFetch from "../../hooks/useAuthFetch.jsx";
import useMessagesContext from "../../hooks/useMessagesContext.jsx";

const Form = () => {
  const { dispatch: dispatchRecipes } = useRecipesContext();
  const { user } = useUsersContext();
  const { dispatch: dispatchMessage } = useMessagesContext();
  const authFetch = useAuthFetch();
  const [imageText, setImageText] = useState("Chose image");
  const [recipeData, setRecipeData] = useState({
    name: "",
    category: "",
    ingredients: [],
    preparation: "",
  });

  const [selectedFile, setSelectedFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRecipeData({ ...recipeData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("name", recipeData.name);
    formData.append("category", recipeData.category);
    formData.append("preparation", recipeData.preparation);
    formData.append("ingredients", JSON.stringify(recipeData.ingredients));

    const url = `http://localhost:8000/api/recipes/form/new/${user._id}`;
    const options = {
      method: "POST",
      body: formData,
    };
    const data = await authFetch(url, options);

    dispatchRecipes({
      type: "CREATE_NEW_RECIPE",
      payload: data.newRecipe,
    });
    dispatchMessage({
      type: "CREATE_RECIPE",
      payload: { text: "Recipe created successfully", show: true },
    });
    setTimeout(() => {
      dispatchMessage({ type: "HIDE_MESSAGE" });
    }, 4000);

    setRecipeData({
      name: "",
      category: "",
      ingredients: [],
      preparation: "",
    });
    setSelectedFile(null);
    setImageText("Choose image");
  };

  const handleImage = (e) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setImageText(file.name);
    }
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
        <option value="main dishes">Main dishes</option>
        <option value="soups & stews">Soups & stews</option>
        <option value="salads">Salads</option>
      </select>
      <label
        htmlFor="file"
        className="w-full bg-(--light-gray) py-2 px-3 rounded-full text-(--text) border-2 focus:border-(--primary) outline-none border-transparent cursor-pointer"
      >
        {imageText}
      </label>
      <input id="file" onChange={handleImage} type="file" className="hidden" />
      <IngredientsInput recipeData={recipeData} setRecipeData={setRecipeData} />
      <textarea
        className="w-full bg-(--light-gray) py-2 px-3 rounded-xl text-(--text) border-2 focus:border-(--primary) outline-none border-transparent"
        placeholder="Recipe preparation . . ."
        name="preparation"
        value={recipeData.preparation}
        onChange={handleChange}
      ></textarea>

      <button className="w-full bg-(--primary) text-(--white) py-2 rounded-full cursor-pointer">
        Create
      </button>
    </form>
  );
};

export default Form;
