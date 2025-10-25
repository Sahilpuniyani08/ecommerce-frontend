import React from "react";

const Loader = ({ width = "w-6", height = "h-6", color = "border-textPrimary" }) => {
  return (
    <div
      className={`border-4 ${color} border-t-transparent rounded-full animate-spin ${width} ${height}`}
    ></div>
  );
};

export default Loader;
