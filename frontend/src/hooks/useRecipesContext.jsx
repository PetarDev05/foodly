// react
import { useContext } from "react";
import { RecipesContext } from "../context/RecipesContext.jsx";

const useRecipesContext = () => {
  const context = useContext(RecipesContext);

  if (!context) {
    console.log(
      "RecipesContext can only be used inside of RecipesContextProvider"
    );
    return;
  }

  return context;
};

export default useRecipesContext;
