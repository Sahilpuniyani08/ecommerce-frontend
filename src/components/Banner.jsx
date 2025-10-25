import React from "react";

const Banner = ({ background = "accentPrimary", content }) => {
  return (
    <div
      className={`bg-${background} font-bold text-textPrimary font-playfair px-2 py-16 md:mx-0 mx-4 md:px-10 md:py-14 rounded-3xl relative overflow-hidden
       after:content-[""] after:h-10 md:after:h-12 after:w-32 after:bg-background after:border-4  after:border-accentPrimary after:ring-[6px] after:ring-white after:absolute after:right-0 after:top-0 after:rounded-3xl
       before:content-[""] before:h-10 md:before:h-12 before:w-32 before:bg-background 
       before:border-4  before:border-accentPrimary before:ring-[6px] before:ring-white 
       before:absolute before:left-0 before:bottom-0 before:rounded-tr-3xl before:rounded-3xl`}
    >
      <p className="text-2xl md:text-5xl text-center font-bold leading-tight ">
        {content.map((item, index) => (
          <React.Fragment key={index}>
            {item.text && <span>{item.text} </span>}
            {item.image && (
              <img
                src={item.image}
                alt={item.text}
                className="inline-block h-10 w-10 md:w-14 md:h-14 object-contain align-middle"
              />
            )}
          </React.Fragment>
        ))}
      </p>
    </div>
  );
};

export default Banner;
