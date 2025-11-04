import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import RecipesContextProvider from "./context/RecipesContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RecipesContextProvider>
      <App />
    </RecipesContextProvider>
  </StrictMode>
);
