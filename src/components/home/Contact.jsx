import React, { useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import Heading from "../common/Heading";
import { diningTable, hangingChair } from "../../assets/images";
import { postContactQuery } from "../../services/contactService";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    query: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const isFormValid = formData.name && formData.email && formData.query;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await postContactQuery(formData)

      if (res.data.success) {
        setMessage("✅ Data added successfully!");
        setFormData({ name: "", email: "", query: "" });
      } else {
        setMessage("❌ " + res.data.message);
      }
    } catch (error) {
      setMessage("❌ Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F6F6F6] rounded-3xl flex items-center justify-center px-4 mx-4 sm:mx-0"
    >
      <img
        src={diningTable}
        alt="contact-img-1"
        className="hidden sm:block absolute w-[30%] -rotate-12 right-0 -bottom-20"
      />
      <img
        src={hangingChair}
        alt="contact-img-1"
        className="absolute -scale-x-100 rotate-6 transform w-[24%] sm:w-[30%] left-0 top-0"
      />
      <div className="z-10 w-full max-w-lg rounded-2xl pt-10 pb-16 md:px-10 md:pb-20">
        {/* Heading */}
        <Heading
          text={"Get In Touch"}
          className="text-2xl sm:text-3xl md:text-4xl font-playFair text-textPrimary mb-6 text-center"
        />

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold font-monstrat text-textPrimary mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full px-3 py-2 sm:px-4 border border-accentSecondary rounded-lg focus:outline-none focus:ring-2 focus:ring-textPrimary font-monstrat text-sm font-medium"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold font-monstrat text-textPrimary mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full px-3 py-2 sm:px-4 border border-accentSecondary rounded-lg focus:outline-none focus:ring-2 focus:ring-textPrimary font-monstrat text-sm font-medium"
            />
          </div>

          {/* Query */}
          <div>
            <label className="block text-sm font-semibold font-monstrat text-textPrimary mb-1">
              Your Query
            </label>
            <textarea
              rows="4"
              name="query"
              value={formData.query}
              onChange={handleChange}
              placeholder="Write your message here..."
              required
              className="w-full px-3 py-2 sm:px-4 border border-accentSecondary rounded-lg focus:outline-none focus:ring-2 focus:ring-textPrimary font-monstrat text-sm font-medium"
            ></textarea>
          </div>

          {/* Send Button */}
          <button
            type="submit"
            disabled={!isFormValid || loading}
            className={`w-full py-2 sm:py-3 font-monstrat font-semibold rounded-lg shadow-md transition text-sm sm:text-base
              ${isFormValid && !loading
                ? "bg-textPrimary text-background hover:opacity-90"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
          >
            {loading ? "Exporting..." : "Export to Excel"}
          </button>
        </form>

        {/* Success / Error message */}
        {message && (
          <p className="mt-4 text-center font-monstrat text-textPrimary text-sm sm:text-base">
            {message}
          </p>
        )}
      </div>
    </section>
  );
};

export default Contact;
