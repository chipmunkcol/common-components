import { useState } from "react";

// interface ToggleProps {
//   handleToggle?: () => void;
// }

const Toggle = () =>
  //   {
  //   handleToggle
  // }: ToggleProps
  {
    const [isOn, setIsOn] = useState(false);
    const toggle = () => {
      setIsOn((prev) => !prev);
    };

    return (
      <div
        onClick={toggle}
        className={`flex ${
          isOn ? "justify-end bg-green-400" : "justify-start bg-gray-10"
        } items-center px-[4px] py-[2px] rounded-[100px] w-[58px] h-[32px] cursor-pointer `}
      >
        <div className={`rounded-full w-[24px] h-[24px] bg-gray-white`} />
      </div>
    );
  };

export default Toggle;
