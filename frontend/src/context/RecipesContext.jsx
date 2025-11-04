// dependencies
import { useReducer, createContext } from "react";

export const RecipesContext = createContext();

const RecipesContextProvider = ({ children }) => {
  const recipesReducer = (state, action) => {
    switch (action.type) {
      case "GET_ALL_RECIPES":
        return { recipes: action.payload };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(recipesReducer, { recipes: [] });

  return (
    <RecipesContext.Provider value={{ ...state, dispatch }}>
      {children}
    </RecipesContext.Provider>
  );
};

export default RecipesContextProvider;
