// dependencies
import { useEffect, useState } from "react";

// hooks
import useUsersContext from "../hooks/useUsersContext.jsx";
import useAuthFetch from "../hooks/useAuthFetch.jsx";
import useRecipesContext from "../hooks/useRecipesContext.jsx";

// components
import RecipeCard from "../components/Personal-feed/RecipeCard.jsx";
import SavedCard from "../components/Saved/SavedCard.jsx";

const Saved = () => {
  const { user } = useUsersContext();
  const authFetch = useAuthFetch();
  const { recipes } = useRecipesContext();

  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const getSavedRecipes = async () => {
      const url = `http://localhost:8000/api/recipes/saved/all/${user._id}`;
      const data = await authFetch(url);
      console.log(data);
      
      setSaved(data);
    };

    getSavedRecipes();
  }, [recipes, user]);

  return (
    <div className="w-full flex flex-col items-center p-3 gap-5">
      <p className="w-full text-2xl text-(--text) font-semibold">
        Saved recipes
      </p>
      <div className="w-fit grid grid-cols-1 min-[1000px]:grid-cols-2 min-[1400px]:grid-cols-3 gap-10 pb-20 pt-5">
        {saved &&
          saved?.map((recipe) => (
            <SavedCard key={recipe._id} recipe={recipe} />
          ))}
        {!saved.length && (
          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 text-(--text) text-xl">
            No saved recipes
          </p>
        )}
      </div>
    </div>
  );
};

export default Saved;
