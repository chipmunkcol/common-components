import React, { useState } from "react";
import { typography } from "../../styles/typography";
import type { Option } from "../../App";

interface Selectbox {
  options: { label: string; value: string }[];
  value?: Option;
  onChange?: (option: Option) => void;
}

const Selectbox: React.FC<Selectbox> = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleOption = (e: React.MouseEvent, option: Option) => {
    e.stopPropagation();
    onChange?.(option);
    setIsOpen(false);
  };

  return (
    <div
      onClick={handleToggle}
      className="relative min-w-[120px] py-[12px] px-[10px] rounded-[8px] bg-selectbox-bg-default border border-selectbox-border-default"
    >
      <div className={`flex justify-between items-center ${typography.body02}`}>
        <div>{value?.label || "선택"}</div>
        <div>▼</div>
        {isOpen && (
          <div className="absolute top-full left-0 w-full mt-1 bg-selectbox-bg-default border border-selectbox-border-default rounded-[8px] shadow-lg z-10">
            {options.map((option, index) => (
              <div
                key={index}
                className={`p-[12px] flex hover:bg-gray-100 cursor-pointer ${
                  index === 0 ? "rounded-t-[8px]" : ""
                } ${index === options.length - 1 ? "rounded-b-[8px]" : ""}`}
                onClick={(e) => handleOption(e, option)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}

        {/* 외부 클릭시 닫기 */}
        {/* {isOpen && (
          <div
            className="fixed inset-0 z-0"
            onClick={() => setIsOpen(false)}
          ></div>
        )} */}
      </div>
    </div>
  );
};

export default Selectbox;
