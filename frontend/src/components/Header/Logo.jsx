// dependecies
import { Link } from "react-router-dom";

// icons
import { LuChefHat } from "react-icons/lu";
import { FaCarrot } from "react-icons/fa6";

const Logo = () => {
  return (
    <Link to="/" className="flex flex-row items-center gap-2 text-3xl">
      <FaCarrot className="text-(--primary)" />
      <p className="font-semibold text-(--primary)">foodly</p>
    </Link>
  );
};

export default Logo;
