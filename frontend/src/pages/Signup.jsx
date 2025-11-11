// components
import SignupForm from "../components/UserActivities/SignupForm.jsx";

// dependecies
import { Link } from "react-router-dom";

// icons
import { FaCarrot } from "react-icons/fa6";

const Signup = () => {
  return (
    <div className="w-full fixed inset-0 min-h-screen z-50 bg-linear-to-r from-(--primary) to-(--secondary)">
      <div className="absolute top-0 p-4 text-3xl text-(--white)">
        <Link
          to="/"
          className="flex flex-row items-center gap-2 text-3xl text-(--white)"
        >
          <FaCarrot />
          <p className="font-semibold">foodly</p>
        </Link>
      </div>
      <SignupForm />
    </div>
  );
};

export default Signup;
