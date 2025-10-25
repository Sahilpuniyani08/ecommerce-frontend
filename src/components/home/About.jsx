import React, { useState } from "react";
import AccordionItem from "../common/AccordionItem";
import Heading from "../common/Heading";
import { darkInterior, roomFurniture } from "../../assets/images";
import CustomButton from "../common/CustomButton";
import { useNavigate } from "react-router-dom";

const About = () => {
    const navigate = useNavigate();
    return (
        <section id="about" className={` relative flex flex-col  gap-10  px-5`}>
            <Heading text={"Transform your Home with furniq furniture"} className={" w=full md:w-[40%] "} />
            <p className="absolute -top-24 md:-top-40  font-playfair -z-10 right-0 translate-x-[60%]  h-[80vh] text-accentPrimary/30 text-[5rem] md:text-[12rem] font-semibold tracking-normal">
                Furniqlo
            </p>

            <div className="flex flex-col md:flex-row w-full relative ">

                {/* Left Section */}
                <div className="flex flex-col  items-start w-full gap-6 md:w-1/2">
                    <img
                        src={darkInterior}
                        alt={"about-image"}
                        className="w-full relative md:right-20  mb-10 md:mb-0 md:w-[100%] h-80  object-cover rounded-xl shadow-md"
                    />

                </div>

                {/* Right Section */}
                <div className="md:w-1/2 w-full flex flex-col items-start">
                    <div className="flex flex-col gap-4">
                        <h4 className="text-lg md:text-base  font-playfair text-textPrimary font-extrabold">Our skilled artisans create furniture that perfectly fits your lifestyle and space. From concept to completion we ensure each piece is crafted with precision and care. </h4>
                        <div className="flex flex-row items-center gap-4 justify-between">
                            <div className="flex flex-col gap-4 text-sm  font-medium text-textPrimary text-left ">
                                <p>From concept to completion we ensure each piece is crafted with precision and care.</p>
                                <p>
                                    Our skilled artisans create furniture that perfectly fits your lifestyle and space.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 text-sm font-medium text-textPrimary text-left">
                                <p>From concept to completion we ensure each piece is crafted with precision and care.</p>
                                <p>
                                    Our skilled artisans create furniture that perfectly fits your lifestyle and space.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10">
                        <CustomButton text={"Shop Our Collection"} onClick={() => navigate("/shop")} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
