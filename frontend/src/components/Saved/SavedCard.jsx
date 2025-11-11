// react
import { Link } from "react-router-dom";

// icons
import { FaCircleDot } from "react-icons/fa6";
import { FaRegBookmark } from "react-icons/fa6";
import { FaRegHeart } from "react-icons/fa";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaBookmark } from "react-icons/fa6";

import { RiFileInfoLine } from "react-icons/ri";
import { IoMdInformationCircleOutline } from "react-icons/io";

// hooks

const SavedCard = ({ recipe }) => {
  const isGreather = recipe.ingredients.length > 3;
  const firstThree = recipe.ingredients.slice(0, 3);

  return (
    <div className="w-full min-[380px]:w-[350px] flex flex-col items-center justify-between bg-(--saved) rounded-xl shadow-[0px_0px_3px_var(--gray)] ">
      <div className="aspect-square max-sm:w-full h-full  bg-cover ">
        <img
          src={recipe.image}
          alt=""
          className="w-full h-full rounded-tl-xl rounded-tr-xl  object-cover"
        />
      </div>
      <div className="w-full sm:min-w-1/2 sm:h-full flex flex-col items-center justify-between gap-3 p-3">
        <div className="w-full flex flex-row items-center justify-between text-xl text-(--primary) font-semibold">
          <span className="">{recipe.name}</span>
          <div className="flex flex-row items-center gap-5 ">
            <FaBookmark className="text-2xl text-(--primary)" />
            <Link
              to={`/details/${recipe._id}`}
              className="text-2xl font-normal text-(--white) bg-(--primary)  rounded-full cursor-pointer"
            >
              <IoMdInformationCircleOutline />
            </Link>
          </div>
        </div>

        <div className="w-full flex flex-col items-center gap-3">
          <p className="w-full flex flex-row items-center justify-between text-(--text)">
            <span className="">
              Category: <span className="font-semibold">{recipe.category}</span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SavedCard;
