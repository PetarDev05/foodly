// context
import { UsersContext } from "../context/UsersContext.jsx";

// react
import { useContext } from "react";

const useUsersContext = () => {
  const context = useContext(UsersContext);

  if (!context) {
    console.log("UsersContext can only be used inside of UsersContextProvider");
    return;
  }

  return context;
};

export default useUsersContext;
