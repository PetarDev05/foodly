// react
import { useState } from "react";

// hooks
import useUsersContext from "./useUsersContext.jsx";

const useLogin = () => {
  const { dispatch: dispatchUsers } = useUsersContext();
  const [error, setError] = useState("");
  const [disabled, setDisabled] = useState(false);
  const login = async (logInData) => {
    const url = "http://localhost:8000/api/users/login";
    const options = {
      method: "POST",
      body: JSON.stringify(logInData),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
      credentials: "include",
    };
    const response = await fetch(url, options);
    const json = await response.json();
    if (!response.ok) {
      setError(json.message);
    } else {
      dispatchUsers({ type: "LOG_IN", payload: json });
    }
  };

  return { login, error, disabled };
};

export default useLogin;
