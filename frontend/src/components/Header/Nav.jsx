// dependencies
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="flex flex-row items-center max-sm:hidden gap-4">
      <Link
        to="/explore"
        className="w-[120px] text-center py-1 bg-(--primary) text-(--white) rounded-full cursor-pointer max-md:text-sm"
      >
        Explore
      </Link>
      <Link
        to="/"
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
  );
};

export default Nav;
