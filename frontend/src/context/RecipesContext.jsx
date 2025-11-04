// dependencies
import { useReducer, createContext } from "react";

export const RecipesContext = createContext();

const RecipesContextProvider = ({ children }) => {
  const recipesReducer = (state, action) => {
    switch (action.type) {
      case "GET_ALL_RECIPES":
        return { recipes: action.payload };
      case "CREATE_NEW_RECIPE":
        return { recipes: [action.payload, ...state.recipes] };
      case "DELETE_RECIPE":
        return {
          recipes: state.recipes.filter(
            (item) => item._id !== action.payload._id
          ),
        };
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
