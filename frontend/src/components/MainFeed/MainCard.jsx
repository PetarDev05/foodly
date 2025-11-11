// dependencies
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// icons
import { FaCircleDot } from "react-icons/fa6";
import { FaRegBookmark } from "react-icons/fa6";
import { FaBookmark } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";

// hooks
import useUsersContext from "../../hooks/useUsersContext.jsx";
import useAuthFetch from "../../hooks/useAuthFetch.jsx";
import useMessagesContext from "../../hooks/useMessagesContext.jsx";
import useRecipesContext from "../../hooks/useRecipesContext.jsx";

const MainCard = ({ recipe }) => {
  const authFetch = useAuthFetch();
  const { user, dispatch: dispatchUser } = useUsersContext();
  const { recipes, dispatch: dispatchRecipe } = useRecipesContext();
  const { dispatch: dispatchMessage } = useMessagesContext();
  const [heart, setHeart] = useState(() => {
    return user?.favorites?.find((item) => item === recipe._id);
  });
  const [bookmark, setBookmark] = useState(() => {
    return user?.saved?.find((item) => item === recipe._id);
  });

  const isGreather = recipe.ingredients.length > 3;
  const firstThree = recipe.ingredients.slice(0, 3);

  const likeRecipe = async () => {
    const url = `http://localhost:8000/api/recipes/main/like/${user._id}`;
    const options = {
      method: "PATCH",
      body: { recipeId: recipe._id },
    };
    const data = await authFetch(url, options);
    dispatchUser({ type: "LIKE_RECIPE", payload: data.newFavorites });
    dispatchRecipe({
      type: "LIKE_RECIPE",
      payload: { likes: data.likes, recipeId: recipe._id },
    });
    dispatchMessage({
      type: "LIKE_RECIPE",
      payload: { text: "Recipe added to favorites", show: true },
    });
    setTimeout(() => {
      dispatchMessage({ type: "HIDE_MESSAGE" });
    }, 4000);
    setHeart(data.newFavorites.find((item) => item === recipe._id));
  };

  const saveRecipe = async () => {
    const url = `http://localhost:8000/api/recipes/main/save/${user._id}`;
    const options = {
      method: "PATCH",
      body: { recipeId: recipe._id },
    };
    const data = await authFetch(url, options);
    dispatchUser({ type: "SAVE_RECIPE", payload: data.newSaved });
    dispatchMessage({
      type: "SAVE_RECIPE",
      payload: { text: "Recipe saved to library", show: true },
    });
    setTimeout(() => {
      dispatchMessage({ type: "HIDE_MESSAGE" });
    }, 4000);
    setBookmark(data.newSaved.find((item) => item === recipe._id));
  };

  return (
    <div className="w-full min-[380px]:w-[350px] sm:w-[600px] lg:w-[700px] flex flex-col sm:flex-row items-center justify-between bg-(--main) rounded-xl shadow-[0px_0px_3px_var(--gray)] ">
      <div className="aspect-square max-sm:w-full h-full sm:max-w-3/7 lg:max-w-2/5 bg-cover ">
        <img
          src={recipe.image}
          alt=""
          className="w-full h-full max-sm:rounded-tl-xl max-sm:rounded-tr-xl sm:rounded-l-xl object-cover"
        />
      </div>
      <div className="w-full sm:min-w-1/2 sm:h-full flex flex-col items-center justify-between gap-3 p-3">
        <div className="w-full flex flex-row items-center justify-between text-xl text-(--primary) font-semibold">
          <span className="">{recipe.name}</span>
          <div className="flex flex-row items-center gap-6 px-2 text-2xl">
            {heart ? (
              <FaHeart className="text-(--heart) cursor-pointer" />
            ) : (
              <FaRegHeart
                onClick={likeRecipe}
                className="text-(--heart) cursor-pointer"
              />
            )}
            {bookmark ? (
              <FaBookmark className="text-(--text) cursor-pointer" />
            ) : (
              <FaRegBookmark
                onClick={saveRecipe}
                className="text-(--text) cursor-pointer"
              />
            )}
          </div>
        </div>
        <div className="w-full text-(--text)">
          <p className="w-full text-lg">Ingredients:</p>
          <ul className="w-full">
            {firstThree.map((ing, index) => (
              <li
                key={index}
                className="w-full flex flex-row items-center gap-2"
              >
                <FaCircleDot className="text-sm text-(--primary)" />
                <span className="">{ing}</span>
              </li>
            ))}
            {isGreather ? (
              <li className="w-full flex flex-row items-center gap-2">
                <FaCircleDot className="text-sm text-(--primary)" />
                <span className="">. . .</span>
              </li>
            ) : (
              <li className="w-full flex flex-row items-center gap-2">
                <FaCircleDot className="text-sm text-(--main)" />
                <span className="text-(--main)">. . .</span>
              </li>
            )}
          </ul>
        </div>
        <div className="w-full flex flex-col items-center gap-3">
          <p className="w-full flex flex-row items-center justify-between text-(--text)">
            Category: {recipe.category}
          </p>
          <Link
            to={`/details/${recipe._id}`}
            className="w-full bg-(--primary) text-center text-(--white) py-2 rounded-full cursor-pointer"
          >
            See more
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MainCard;
