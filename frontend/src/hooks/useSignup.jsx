// react
import { useState } from "react";

// hooks
import useUsersContext from "./useUsersContext.jsx";

const useSignup = () => {
  const { dispatch: dispatchUsers } = useUsersContext();
  const [error, setError] = useState("");
  const [disabled, setDisabled] = useState(false);
  const signup = async (signUpData) => {
    setDisabled(true);
    const url = "http://localhost:8000/api/users/signup";
    const options = {
      method: "POST",
      body: JSON.stringify(signUpData),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
      credentials: "include"
    };
    const response = await fetch(url, options);
    const json = await response.json();
    if (!response.ok) {
      setDisabled(false);
      setError(json.message);
    } else {
      dispatchUsers({ type: "LOG_IN", payload: json });
      setDisabled(false);
    }
  };

  return { signup, error, disabled };
};

export default useSignup;
