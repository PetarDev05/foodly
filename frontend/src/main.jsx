import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import RecipesContextProvider from "./context/RecipesContext.jsx";
import UsersContextProvider from "./context/UsersContext.jsx";
import MessagesContextProvider from "./context/MessagesContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UsersContextProvider>
      <RecipesContextProvider>
        <MessagesContextProvider>
          <App />
        </MessagesContextProvider>
      </RecipesContextProvider>
    </UsersContextProvider>
  </StrictMode>
);
