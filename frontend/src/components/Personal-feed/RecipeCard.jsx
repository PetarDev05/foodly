// dependencies
import { useState } from "react";
import { Link } from "react-router-dom";

// icons
import { FaCircleDot } from "react-icons/fa6";
import { FaRegBookmark } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaRegTrashCan } from "react-icons/fa6";

// hooks
import useRecipesContext from "../../hooks/useRecipesContext.jsx";
import useAuthFetch from "../../hooks/useAuthFetch.jsx";
import useMessagesContext from "../../hooks/useMessagesContext.jsx";

const RecipeCard = ({ recipe }) => {
  const { dispatch: dispatchRecipes } = useRecipesContext();
  const authFetch = useAuthFetch();
  const { dispatch: dispatchMessage } = useMessagesContext();

  const deleteRecipe = async () => {
    const url = `http://localhost:8000/api/recipes/personal/delete/${recipe._id}`;
    const options = {
      method: "DELETE",
    };

    const data = await authFetch(url, options);

    dispatchRecipes({ type: "DELETE_RECIPE", payload: data.deletedRecipe });
    dispatchMessage({
      type: "DELETE_RECIPE",
      payload: { text: "Recipe deleted successfully", show: true },
    });
    setTimeout(() => {
      dispatchMessage({ type: "HIDE_MESSAGE" });
    }, 4000);
  };

  const isGreather = recipe.ingredients.length > 3;
  const firstThree = recipe.ingredients.slice(0, 3);

  return (
    <div className="w-full min-[380px]:w-[350px] sm:w-[600px] lg:w-[700px] flex flex-col sm:flex-row items-center justify-between bg-(--white) rounded-xl shadow-[0px_0px_3px_var(--gray)] ">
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
          <span
            onClick={deleteRecipe}
            className="text-xl p-2 bg-(--light-gray) text-(--text) rounded-full cursor-pointer"
          >
            <FaRegTrashCan />
          </span>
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
              ""
            )}
          </ul>
        </div>
        <div className="w-full flex flex-col items-center gap-3">
          <p className="w-full flex flex-row items-center justify-between text-(--text)">
            <span className="">Category: {recipe.category}</span>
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

export default RecipeCard;
