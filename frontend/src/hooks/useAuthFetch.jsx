// hooks
import useUsersContext from "./useUsersContext.jsx";

const useAuthFetch = () => {
  const { user, dispatch: dispatchUser } = useUsersContext();

  const authFetch = async (url, options = {}) => {
    const isFormData = options.body instanceof FormData;
    const requestOptions = {
      method: options.method || "GET",
      body: isFormData
        ? options.body
        : options.body
        ? JSON.stringify(options.body)
        : undefined,
      headers: {
        Authorization: `Bearer ${user.accessToken}`,
        ...(isFormData
          ? {}
          : { "Content-type": "application/json; charset=UTF-8" }),
      },
      credentials: "include",
    };

    let response = await fetch(url, requestOptions);
    if (!response.ok) {
      const json = await response.json();
      if (
        json.message === "Invalid authorization header" ||
        json.message === "Invalid or expired token"
      ) {
        const refreshResponse = await fetch(
          "http://localhost:8000/api/users/refresh",
          {
            method: "POST",
            credentials: "include",
          }
        );

        const refreshJson = await refreshResponse.json();

        if (!refreshResponse.ok) {
          dispatchUser({ type: "LOG_OUT" });
          throw new Error(refreshJson.message);
        }

        dispatchUser({ type: "LOG_IN", payload: refreshJson });
        const newToken = refreshJson.accessToken;

        requestOptions.headers.Authorization = `Bearer ${newToken}`;

        response = await fetch(url, requestOptions);
      } else {
        console.log(json);
        throw new Error(json.message || JSON.stringify(json));
      }
    }

    if (response.status === 204) return {};

    return await response.json();
  };

  return authFetch;
};

export default useAuthFetch;
