// react
import { useEffect, useState } from "react";

// components
import MainCard from "../components/MainFeed/MainCard.jsx";

// hooks
import useRecipesContext from "../hooks/useRecipesContext.jsx";
import useAuthFetch from "../hooks/useAuthFetch.jsx";
import useMessagesContext from "../hooks/useMessagesContext.jsx";

// icons
import { FaMagnifyingGlass } from "react-icons/fa6";
import { LuCakeSlice } from "react-icons/lu";
import { LuSalad } from "react-icons/lu";
import { LuSoup } from "react-icons/lu";
import { TbMeat } from "react-icons/tb";
import { MdOutlineCookie } from "react-icons/md";

const MainFeed = () => {
  const { dispatch: dispatchMessage } = useMessagesContext();
  const { recipes, dispatch: dispatchRecipes } = useRecipesContext();
  const authFetch = useAuthFetch();
  const [currentCategory, setCurrentCategory] = useState("snacks");
  const [selectedRecipes, setSelectedRecipes] = useState([]);

  // Seach engine
  const [searchBar, setSearchBar] = useState("");
  // const [filteredRecipes, setFilteredRecipes] = useState([]);

  useEffect(() => {
    const fetchAllRecipes = async () => {
      const url = "http://localhost:8000/api/recipes/personal/all";
      const data = await authFetch(url);
      dispatchRecipes({
        type: "GET_ALL_RECIPES",
        payload: data.recipes,
      });
    };

    fetchAllRecipes();
  }, [dispatchRecipes]);

  useEffect(() => {
    if (!currentCategory) {
      return;
    }
    const filtered = recipes?.filter(
      (item) => item.category === currentCategory
    );
    setSelectedRecipes(filtered);
  }, [currentCategory, recipes]);

  const handleChange = (e) => {
    const { value } = e.target;
    setSearchBar(value);
  };

  const handleSearch = () => {
    setCurrentCategory("");
    dispatchMessage({ type: "HIDE_MESSAGE" });
    const filtered = recipes?.filter((item) => {
      return item.name.toLowerCase().includes(searchBar.toLowerCase());
    });
    setSelectedRecipes(filtered);

    dispatchMessage({
      type: "SEARCH_RESULT",
      payload: {
        text: `${filtered.length} ${
          filtered.length === 1 ? "result" : "results"
        }`,
        show: true,
      },
    });
    setTimeout(() => {
      dispatchMessage({ type: "HIDE_MESSAGE" });
    }, 4000);

    setSearchBar("");
  };

  return (
    <div className="w-full flex flex-col items-center justify-between gap-5 p-3">
      <div className="w-full flex flex-col sm:flex-row  items-center gap-5">
        <p className="w-full text-2xl text-(--text) font-semibold">
          Explore recipes
        </p>

        <div className="w-full min-[430px]:w-[400px] h-[45px] flex flex-row items-center gap-3">
          <input
            type="text"
            value={searchBar}
            onChange={handleChange}
            className="flex-1 h-full min-w-[120px] bg-(--light-gray) px-3 rounded-full border-2 focus:border-(--primary) outline-none border-transparent"
            placeholder="Search"
          />
          <button
            onClick={handleSearch}
            className="text-2xl text-(--white) bg-(--primary) h-full px-5 rounded-full cursor-pointer"
          >
            <FaMagnifyingGlass />
          </button>
        </div>
      </div>
      <div className="w-full flex flex-row items-center justify-center gap-3 max-sm:gap-2 text-2xl text-(--white) sm:transform max-sm:scale-[85%]">
        <button
          onClick={() => setCurrentCategory("snacks")}
          className="py-2 px-4 rounded-full bg-(--primary) flex flex-row items-center gap-2 cursor-pointer"
        >
          <MdOutlineCookie />
          <span className="text-lg max-lg:hidden">Snacks</span>
        </button>
        <button
          onClick={() => setCurrentCategory("soups & stews")}
          className="py-2 px-4 rounded-full bg-(--primary) flex flex-row items-center gap-2 cursor-pointer"
        >
          <LuSoup />
          <span className="text-lg max-lg:hidden">Soups & Stews</span>
        </button>
        <button
          onClick={() => setCurrentCategory("main dishes")}
          className="py-2 px-4 rounded-full bg-(--primary) flex flex-row items-center gap-2 cursor-pointer"
        >
          <TbMeat />
          <span className="text-lg max-lg:hidden">Main dishes</span>
        </button>
        <button
          onClick={() => setCurrentCategory("salads")}
          className="py-2 px-4 rounded-full bg-(--primary) flex flex-row items-center gap-2 cursor-pointer"
        >
          <LuSalad />
          <span className="text-lg max-lg:hidden">Salads</span>
        </button>
        <button
          onClick={() => setCurrentCategory("desserts")}
          className="py-2 px-4 rounded-full bg-(--primary) flex flex-row items-center gap-2 cursor-pointer"
        >
          <LuCakeSlice />
          <span className="text-lg max-lg:hidden">Desserts</span>
        </button>
      </div>
      <div className="w-fit grid grid-cols-1 min-[1500px]:grid-cols-2 gap-10 pt-5 pb-15">
        {selectedRecipes &&
          selectedRecipes?.map((recipe) => (
            <MainCard key={recipe._id} recipe={recipe} />
          ))}
        {!selectedRecipes.length && (
          <p className="absolute top-1/2 -translate-x-1/2 text-(--text) text-xl">
            No recipes available
          </p>
        )}
      </div>
    </div>
  );
};

export default MainFeed;
