// src/components/common/SearchInput.jsx
import React, { useState, useEffect } from "react";

const SearchInput = ({ value, onChange, placeholder = "Search..." }) => {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(localValue);
    }, 500); // debounce 500ms

    return () => clearTimeout(handler);
  }, [localValue, onChange]);

  return (
    <input
      type="text"
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      placeholder={placeholder}
      className="flex-1 border font-medium active:ring-textPrimary px-3 py-2 rounded-2xl text-sm w-full md:w-auto"
    />
  );
};

export default SearchInput;
