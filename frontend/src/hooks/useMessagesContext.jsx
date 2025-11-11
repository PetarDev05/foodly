// react
import { useContext } from "react";

// context
import { MessagesContext } from "../context/MessagesContext.jsx";

const useMessagesContext = () => {
  const context = useContext(MessagesContext);

  if (!context) {
    return;
  }

  return context;
};

export default useMessagesContext;
