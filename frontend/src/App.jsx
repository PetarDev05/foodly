// react
import { useEffect } from "react";

// Dependencies
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Pages
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import MainFeed from "./pages/MainFeed.jsx";
import PersonalFeed from "./pages/PersonalFeed.jsx";
import RecipeDetails from "./pages/RecipeDetails.jsx";
import RecipeForm from "./pages/RecipeForm.jsx";
import Saved from "./pages/Saved.jsx";

// Components
import Header from "./components/Header/Header.jsx";
import Message from "./components/Messages/Message.jsx";
import Loading from "./components/Basic/Loading.jsx";

// hooks
import useUsersContext from "./hooks/useUsersContext.jsx";

const App = () => {
  const { user, dispatch: dispatchUser } = useUsersContext();

  useEffect(() => {
    const initUserContext = async () => {
      try {
        const refreshResponse = await fetch(
          "http://localhost:8000/api/users/refresh",
          {
            method: "POST",
            credentials: "include",
          }
        );
        const userData = await refreshResponse.json();

        if (!refreshResponse.ok) {
          console.log(userData.error);
          dispatchUser({ type: "LOG_OUT" });
          return;
        }

        dispatchUser({ type: "LOG_IN", payload: userData });
      } catch (error) {
        dispatchUser({ type: "LOG_OUT" });
      }
    };

    initUserContext();
  }, []);

  return (
    <BrowserRouter>
      <Loading user={user} />
      <Message />
      <Header />
      <div className="pt-[68px] max-sm:pb-[68px]">
        <Routes>
          <Route
            path="/"
            element={user ? <MainFeed /> : <Navigate to="/login" />}
          />
          <Route
            path="/personal"
            element={user ? <PersonalFeed /> : <Navigate to="/login" />}
          />
          <Route
            path="/details/:recipeId"
            element={user ? <RecipeDetails /> : <Navigate to="/login" />}
          />
          <Route
            path="/form"
            element={user ? <RecipeForm /> : <Navigate to="/login" />}
          />
          <Route
            path="/saved"
            element={user ? <Saved /> : <Navigate to="/login" />}
          />
          <Route
            path="/login"
            element={!user ? <Login /> : <Navigate to="/" />}
          />
          <Route
            path="/signup"
            element={!user ? <Signup /> : <Navigate to="/" />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
