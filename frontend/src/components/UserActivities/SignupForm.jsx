// dependencies
import { Link } from "react-router-dom";

// react
import { useState } from "react";

// hooks
import useSignup from "../../hooks/useSignup.jsx";

const SignupForm = () => {
  const { signup, error, disabled } = useSignup();
  const [signUpData, setSignUpData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignUpData({ ...signUpData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signup(signUpData);
    setSignUpData({
      username: "",
      email: "",
      password: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="absolute w-[90%] min-[530px]:w-[500px] top-1/2 left-1/2 -translate-1/2 bg-(--white) shadow-[0px_0px_3px_var(--gray)] p-7 rounded-2xl flex flex-col items-center justify-between gap-7 text-(--text)"
    >
      <div className="w-full flex flex-col items-center gap-5">
        <p className="text-2xl text-(--primary) font-semibold text-center">
          Create new account
        </p>
        <p className="text-center">
          <span className="">Already have an account?</span>
          <Link to="/login" className="text-(--primary) underline ml-1">
            Log in here
          </Link>
        </p>
      </div>

      <input
        type="text"
        name="username"
        value={signUpData.username}
        onChange={handleChange}
        className="w-full bg-(--light-gray) py-2 px-3 rounded-full border-2 focus:border-(--primary) outline-none border-transparent"
        placeholder="Enter username"
      />
      <input
        type="email"
        name="email"
        value={signUpData.email}
        onChange={handleChange}
        className="w-full bg-(--light-gray) py-2 px-3 rounded-full border-2 focus:border-(--primary) outline-none border-transparent"
        placeholder="Enter e-mail"
      />
      <input
        type="password"
        name="password"
        value={signUpData.password}
        onChange={handleChange}
        className="w-full bg-(--light-gray) py-2 px-3 rounded-full border-2 focus:border-(--primary) outline-none border-transparent"
        placeholder="Enter password"
      />

      <button
        type="submit"
        disabled={disabled}
        className="w-full bg-(--primary) text-(--white) py-2 rounded-full cursor-pointer"
      >
        Sign up
      </button>
      {error && (
        <p className="w-full py-1 bg-(--error-bg) text-(--error) border text-center rounded-full">
          {error}
        </p>
      )}
    </form>
  );
};

export default SignupForm;
