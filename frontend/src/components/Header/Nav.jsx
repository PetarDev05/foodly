// dependencies
import { Link } from "react-router-dom";

// icons
import { MdOutlineLogout } from "react-icons/md";

// hooks
import useUsersContext from "../../hooks/useUsersContext.jsx";

const Nav = () => {
  const { dispatch: dispatchUser } = useUsersContext();

  const handleLogout = async () => {
    const url = "http://localhost:8000/api/users/logout";
    const options = {
      method: "POST",
      credentials: "include",
    };
    const data = await fetch(url, options);
    const json = await data.json();
    console.log(json);

    dispatchUser({ type: "LOG_OUT" });
  };

  return (
    <div className="flex flex-row gap-4">
      <div className="flex flex-row items-center max-md:hidden gap-4">
        <Link
          to="/"
          className="w-[120px] text-center py-1 bg-(--primary) text-(--white) rounded-full cursor-pointer max-md:text-sm"
        >
          Explore
        </Link>
        <Link
          to="/personal"
          className="w-[120px] text-center py-1 bg-(--primary) text-(--white) rounded-full cursor-pointer max-md:text-sm"
        >
          My recipes
        </Link>
        <Link
          to="/form"
          className="w-[120px] text-center py-1 bg-(--primary) text-(--white) rounded-full cursor-pointer max-md:text-sm"
        >
          New recipe
        </Link>
      </div>
      <button
        onClick={handleLogout}
        className=" text-center px-2 py-2 text-xl bg-(--primary) text-(--white) rounded-full cursor-pointer"
      >
        <MdOutlineLogout />
      </button>
    </div>
  );
};

export default Nav;
