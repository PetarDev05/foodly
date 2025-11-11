// react
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// hooks
import useRecipesContext from "../hooks/useRecipesContext.jsx";
import useUsersContext from "../hooks/useUsersContext.jsx";

// icons
import { IoBookOutline } from "react-icons/io5";

// components
import RecipeCard from "../components/Personal-feed/RecipeCard.jsx";

const PersonalFeed = () => {
  const { recipes, dispatch: dispatchRecipes } = useRecipesContext();
  const { user, dispatch: dispatchUser } = useUsersContext();
  const [personalRecipes, setPersonalRecipes] = useState([]);

  useEffect(() => {
    if (recipes && user?._id) {
      setPersonalRecipes(
        recipes.filter((recipe) => recipe.userId === user._id)
      );
    }
  }, [recipes, user?._id]);

  return (
    <div className="flex flex-col items-center justify-start gap-5 p-3">
      <div className="w-full flex flex-row items-center justify-between">
        <h2 className="text-2xl text-(--text) font-semibold">My recipes</h2>
        <Link
          to="/saved"
          className="bg-(--primary) text-center text-(--white) py-1 px-4 rounded-full cursor-pointer flex flex-row items-center gap-3"
        >
          <IoBookOutline className="text-lg" />
          <span className="">Library</span>
        </Link>
      </div>
      <div className="w-fit grid grid-cols-1 min-[1500px]:grid-cols-2 gap-10 pt-5 pb-15">
        {personalRecipes &&
          personalRecipes?.map((recipe) => (
            <RecipeCard
              key={recipe._id}
              recipe={recipe}
              setPersonalRecipes={setPersonalRecipes}
            />
          ))}
        {!personalRecipes.length && (
          <p className="absolute top-1/2 -translate-x-1/2 text-(--text) text-xl">
            No recipes created
          </p>
        )}
      </div>
    </div>
  );
};

export default PersonalFeed;
