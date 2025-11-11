// icons
import { FaCarrot } from "react-icons/fa6";

const Loading = ({ user }) => {
  const isVisible = !user;
  return (
    <div
      className={`fixed bg-linear-to-r from-(--primary) to-(--secondary) z-50 inset-0 text-5xl text-(--white) font-semibold flex flex-row  transition-opacity ${
        isVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      } duration-300 items-center justify-center gap-2`}
    >
      <FaCarrot />
      <span className="">foodly</span>
    </div>
  );
};

export default Loading;
