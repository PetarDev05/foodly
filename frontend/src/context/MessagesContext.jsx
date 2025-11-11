import { createContext, useReducer } from "react";

export const MessagesContext = createContext();

const MessagesContextProvider = ({ children }) => {
  const messagesReducer = (state, action) => {
    switch (action.type) {
      case "SAVE_RECIPE":
        return { message: action.payload };
      case "LIKE_RECIPE":
        return { message: action.payload };
      case "DELETE_RECIPE":
        return { message: action.payload };
      case "CREATE_RECIPE":
        return { message: action.payload };
      case "SEARCH_RESULT":
        return { message: action.payload };
      case "HIDE_MESSAGE":
        return { message: { ...state.message, show: false } };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(messagesReducer, { message: {} });

  return (
    <MessagesContext.Provider value={{ ...state, dispatch }}>
      {children}
    </MessagesContext.Provider>
  );
};

export default MessagesContextProvider;
