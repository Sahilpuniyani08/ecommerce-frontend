import React, { useState } from "react";
import AccordionItem from "../common/AccordionItem";
import Heading from "../common/Heading";
import { roomFurniture } from "../../assets/images";
import CustomButton from "../common/CustomButton";
import { useNavigate } from "react-router-dom";

// Main Banner with Accordion
const FrequentlyAskedQuestions = ({ accordionItems }) => {
    const navigate = useNavigate();
    return (
        <div className={`flex flex-col  gap-10  px-5`}>
            <Heading text={"Frequently Asaked Questions"} />
            <div className="flex flex-col md:flex-row w-full relative ">

                {/* Left Section */}
                <div className="flex flex-col  items-start w-full gap-6 md:w-1/2">
                    <img
                        src={roomFurniture}
                        alt={"Room Furniture"}
                        className=" w-full mb-10 md:mb-0 md:w-[80%] h-80  object-cover rounded-xl shadow-md"
                    />

                </div>

                {/* Right Section (Accordion) */}
                <div className="md:w-1/2 w-full flex flex-col">
                <div className="w-full space-y-4">
                    {accordionItems.map((item, index) => (
                        <AccordionItem
                            key={index}
                            question={item.question}
                            answer={item.answer}
                        />
                    ))}
                    </div>
                    <div className="mt-10">
                        <CustomButton text={"Shop Our Collection"} onClick={() => navigate("/shop")} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FrequentlyAskedQuestions;
