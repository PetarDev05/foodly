// hooks
import useMessagesContext from "../../hooks/useMessagesContext.jsx";

// icons
import { FaCircleCheck } from "react-icons/fa6";

const Message = () => {
  const { message } = useMessagesContext();

  return (
    <div
      className={`fixed transition-transform duration-300 ease-out ${
        message.show ? "translate-y-2" : "-translate-y-full"
      } left-1/2 -translate-x-1/2 z-40 bg-(--white) p-3 border-2 border-(--primary) rounded-lg flex flex-row items-center gap-3`}
    >
      <FaCircleCheck className="text-(--check) text-2xl" />
      <span className="">{message.text}</span>
    </div>
  );
};

export default Message;
