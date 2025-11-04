// react
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// hooks
import useRecipesContext from "../hooks/useRecipesContext.jsx";

// icons
import { IoBookOutline } from "react-icons/io5";

// components
import RecipeCard from "../components/Personal-feed/recipeCard.jsx";

const PersonalFeed = () => {
  const { recipes, dispatch: dispatchRecipes } = useRecipesContext();

  useEffect(() => {
    const fetchAllRecipes = async () => {
      const url = "http://localhost:8000/api/recipes/personal/all";
      const response = await fetch(url);
      const json = await response.json();
      if (!response.ok) {
        throw new Error("Error fetching recipes");
      }
      dispatchRecipes({ type: "GET_ALL_RECIPES", payload: json.recipes });
    };

    fetchAllRecipes();
  }, [dispatchRecipes]);

  return (
    <div className="flex flex-col items-center justify-start gap-5 p-3">
      <div className="w-full flex flex-row items-center justify-between">
        <h2 className="text-2xl text-(--text) font-semibold">My recipes</h2>
        <Link
          to="saved"
          className="bg-(--primary) text-center text-(--white) py-1 px-4 rounded-full cursor-pointer flex flex-row items-center gap-3"
        >
          <IoBookOutline className="text-lg" />
          <span className="">Library</span>
        </Link>
      </div>
      <div className="w-fit grid grid-cols-1 min-[1500px]:grid-cols-2 gap-10 py-10">
        {recipes &&
          recipes?.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
      </div>
    </div>
  );
};

export default PersonalFeed;
