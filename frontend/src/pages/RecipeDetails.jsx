// react
import { useParams } from "react-router-dom";

// hooks
import useRecipesContext from "../hooks/useRecipesContext.jsx";
import useAuthFetch from "../hooks/useAuthFetch.jsx";
import useUsersContext from "../hooks/useUsersContext.jsx";
import useMessagesContext from "../hooks/useMessagesContext.jsx";

// icons
import { FaCircleDot } from "react-icons/fa6";
import { FaBookmark } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import { IoIosSend } from "react-icons/io";
import { useEffect, useState } from "react";
import { FaRegBookmark } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";

const RecipeDetails = () => {
  const { dispatch: dispatchMessage } = useMessagesContext();
  const { user, dispatch: dispatchUser } = useUsersContext();
  const authFetch = useAuthFetch();
  const { recipes } = useRecipesContext();
  const { recipeId } = useParams();
  const [selectedRecipe, setSelectedRecipe] = useState(
    recipes.find((item) => item._id === recipeId)
  );
  const [commentInput, setCommentInput] = useState("");
  const firstLetter = user.username[0];
  const [comments, setComments] = useState([]);

  const heart = user?.favorites?.includes(selectedRecipe._id);
  const bookmark = user?.saved?.includes(selectedRecipe._id);

  const handleChange = async (e) => {
    const { value } = e.target;
    setCommentInput(value);
  };

  useEffect(() => {
    const getAllComments = async () => {
      const url = `http://localhost:8000/api/comments/details/all/${recipeId}`;
      const data = await authFetch(url);
      setComments(data);
    };

    getAllComments();
  }, []);

  useEffect(() => {
    const updated = recipes.find((item) => item._id === recipeId);
    if (updated) setSelectedRecipe(updated);
  }, [recipeId]);

  const handleComment = async () => {
    const url = `http://localhost:8000/api/comments/details/create/${user._id}`;
    if (!commentInput) {
      return;
    }
    const options = {
      method: "POST",
      body: {
        recipeId,
        text: commentInput,
        firstLetter,
      },
    };
    const data = await authFetch(url, options);
    setComments([data.newComment, ...comments]);
    setCommentInput("");
  };

  const likeRecipe = async () => {
    const url = `http://localhost:8000/api/recipes/main/like/${user._id}`;
    const options = {
      method: "PATCH",
      body: { recipeId: recipeId },
    };
    const data = await authFetch(url, options);
    dispatchUser({ type: "LIKE_RECIPE", payload: data.newFavorites });
    dispatchMessage({
      type: "LIKE_RECIPE",
      payload: { text: "Recipe saved to favorites", show: true },
    });
    setTimeout(() => {
      dispatchMessage({ type: "HIDE_MESSAGE" });
    }, 4000);
    setSelectedRecipe((prev) => ({ ...prev, likes: prev.likes + 1 }));
  };

  const saveRecipe = async () => {
    const url = `http://localhost:8000/api/recipes/main/save/${user._id}`;
    const options = {
      method: "PATCH",
      body: { recipeId: recipeId },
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
  };

  return (
    <div className="w-full flex items-start justify-center">
      <div className="max-w-[770px] flex flex-col items-center justify-center gap-5 p-3 pb-20 text-(--text)">
        <p className="w-full text-2xl font-semibold px-3">
          {selectedRecipe.name}
        </p>
        <div className="w-full flex max-[500px]:flex-col items-center justify-between px-3 gap-3">
          <p className="max-[500px]:w-full">
            Category:{" "}
            <span className="font-semibold">{selectedRecipe.category}</span>
          </p>
          <div className="max-[500px]:w-full flex flex-row items-center gap-5">
            <span className="flex flex-row gap-2">
              {heart ? (
                <FaHeart className="text-2xl text-(--heart)" />
              ) : (
                <FaRegHeart
                  className="text-2xl text-(--heart)"
                  onClick={likeRecipe}
                />
              )}
              {selectedRecipe.likes}
            </span>
            <span className="flex flex-row gap-2">
              {bookmark ? (
                <FaBookmark className="text-2xl" />
              ) : (
                <FaRegBookmark className="text-2xl" onClick={saveRecipe} />
              )}
              {bookmark ? "saved" : ""}
            </span>
          </div>
        </div>
        <div className="aspect-square flex justify-start w-full md:w-[744px] bg-cover ">
          <img
            src={selectedRecipe.image}
            alt=""
            className="w-full h-full rounded-xl object-cover"
          />
        </div>
        <div className="w-full px-3">
          <p className="text-xl font-semibold mb-3">Ingredients:</p>
          <ul className="flex flex-col items-start gap-3">
            {selectedRecipe.ingredients.map((ing, i) => (
              <li key={i} className="flex flex-row items-center gap-3">
                <FaCircleDot className="text-(--primary)" />
                {ing}
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full flex flex-col items-start gap-3 px-3">
          <p className="text-xl font-semibold">Preparation:</p>
          <p className="">{selectedRecipe.preparation}</p>
        </div>
        <div className="w-full py-5 px-3 flex flex-col gap-5">
          <p className="text-xl font-semibold">Comments</p>
          <div className="w-full rounded-md flex flex-col items-start gap-3 p-3 bg-(--comments-bg) max-h-[400px] overflow-y-auto">
            {comments &&
              comments?.map((comment, i) => (
                <p
                  key={i}
                  className="rounded-md w-full flex flex-row items-start justify-start gap-2"
                >
                  <span className="bg-(--primary) min-w-8 h-8 rounded-full flex items-center justify-center font-semibold text-(--white) text-xl ">
                    {comment.firstLetter}
                  </span>
                  <span className="w-fit  bg-(--white) p-2 rounded-md">
                    {comment.text}
                  </span>
                </p>
              ))}
            {!comments.length && <p>No comments for this recipe</p>}
          </div>
          <div className="w-full flex flex-row items-center gap-2">
            <input
              type="text"
              value={commentInput}
              onChange={handleChange}
              className="min-w-[100px] max-[350px]:w-[100px] flex-1  bg-(--light-gray) py-2 px-3 rounded-full border-2 focus:border-(--primary) outline-none border-transparent"
              placeholder="Enter comment"
            />
            <button
              onClick={handleComment}
              className="text-3xl text-(--white) bg-(--primary)  py-1.5 px-4 max-[350px]:px-2 rounded-full text-center cursor-pointer"
            >
              <IoIosSend className=" " />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
