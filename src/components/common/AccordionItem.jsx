import { useState, useRef, useEffect } from "react";
import { Minus, Plus } from "../../assets/icons";

const AccordionItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (contentRef.current) {
      setHeight(open ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [open]);

  return (
    <div className="border-b border-gray-300">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-2 text-left text-xl font-playfair font-semibold text-textPrimary"
      >
        {question}
        {open ? (
          <Minus className="ml-2 text-lg font-bold text-textPrimary" />
        ) : (
          <Plus className="ml-2 text-lg font-bold text-textPrimary" />
        )}
      </button>

      {/* Smooth collapsible content */}
      <div
        ref={contentRef}
        style={{
          maxHeight: height,
        }}
        className="overflow-hidden transition-all duration-100 ease-in-out"
      >
        <p className="py-2 font-medium text-base text-textPrimary">{answer}</p>
      </div>
    </div>
  );
};

export default AccordionItem;
