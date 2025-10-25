// src/components/shop/ShopCardSkeleton.jsx
import React from "react";

const ShopCardSkeleton = ({ idx }) => {
  return (
    <div
      className={`rounded-3xl overflow-hidden flex flex-col animate-pulse bg-gray-200/20 
        ${idx % 7 === 6 ? "col-span-2 row-span-2" : ""}`}
    >
      <div
        className={`rounded-3xl bg-gray-300 ${
          idx % 7 === 6
            ? "w-full flex-1 h-[500px] mb-2"
            : "w-full h-[250px] mb-2"
        }`}
      ></div>
      <div className="flex flex-col sm:flex-row items-start justify-between p-2 text-gray-400">
        <div>
          <div className="h-3 w-20 bg-gray-300 rounded mb-2"></div>
          <div className="h-3 w-16 bg-gray-300 rounded"></div>
        </div>
        <div className="h-3 w-12 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default ShopCardSkeleton;
