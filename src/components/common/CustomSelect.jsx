import React, { useState, useRef, useEffect } from "react";
import { DownArrow } from "../../assets/icons";
const CustomSelect = ({ value, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLabel = options.find((opt) => opt.value === value)?.label || "";

  return (
    <div ref={dropdownRef} className="relative w-full md:w-44 text-textPrimary">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex justify-between items-center border px-3 py-2 rounded-2xl text-sm bg-white font-medium w-full flex-1 "
      >
        <span>{selectedLabel}</span>
        <DownArrow size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown menu */}
      <div
        className={`absolute top-full left-0 w-full bg-white border rounded-xl mt-1 overflow-hidden transition-all font-medium duration-300 ease-in-out 
          ${open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
        style={{ zIndex: 1000 }}
      >
        {options.map((opt) => (
          <div
            key={opt.value}
            className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
            onClick={() => {
              onChange(opt.value);
              setOpen(false);
            }}
          >
            {opt.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomSelect;
