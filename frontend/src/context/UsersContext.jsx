// react
import { useReducer, createContext } from "react";

export const UsersContext = createContext();

const UsersContextProvider = ({ children }) => {
  const userReducer = (state, action) => {
    switch (action.type) {
      case "LOG_IN":
        return { user: action.payload };
      case "LIKE_RECIPE":
        return { user: { ...state.user, favorites: action.payload } };
      case "SAVE_RECIPE":
        return { user: { ...state.user, saved: action.payload } };
      case "LOG_OUT":
        return { user: null };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(userReducer, { user: null });

  return (
    <UsersContext.Provider value={{ ...state, dispatch }}>
      {children}
    </UsersContext.Provider>
  );
};

export default UsersContextProvider;
