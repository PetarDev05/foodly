// Dependencies
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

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

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <div className="pt-[68px] max-sm:pb-[68px]">
        <Routes>
          <Route path="/" element={<PersonalFeed />} />
          <Route path="/explore" element={<MainFeed />} />
          <Route path="/details" element={<RecipeDetails />} />
          <Route path="/form" element={<RecipeForm />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
