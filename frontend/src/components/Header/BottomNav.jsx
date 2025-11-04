// dependencies
import { Link } from "react-router-dom";

// icons
import { FaRegCompass } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";
import { FaRegSquarePlus } from "react-icons/fa6";

const BottomNav = () => {
  return (
    <div className="w-full sm:hidden fixed bottom-0 right-0 left-0 p-4 flex flex-row items-center justify-around text-4xl text-(--primary) bg-(--white)">
      <Link to="/explore">
        <FaRegCompass />
      </Link>
      <Link to="/form">
        <FaRegSquarePlus />
      </Link>
      <Link to="/">
        <FaRegUser />
      </Link>
    </div>
  );
};

export default BottomNav;
