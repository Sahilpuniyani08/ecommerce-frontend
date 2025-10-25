// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { IoMdClose, IoMdMenu } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCart } from "../features/cart/cartThunks";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch()

  const { cart, loading, error } = useSelector((state) => state.cart);

  console.log(cart)
  useEffect(() => {
    if ( cart== null || cart?.products?.length  == 0) {
      dispatch(getCart());
    }
  }, [dispatch]);

  // Sections on Home page
  const homeSections = [
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
    { name: "Featured Products", id: "featured-products" },
  ];

  // Pages outside Home
  const pages = [
    { name: "Shop", path: "/shop" },
    { name: "Orders", path: "/orders" },
    { name: "Cart", path: "/cart" },
  ];

  const handleScrollTo = (id) => {
    if (location.pathname !== "/") {
      navigate("/"); // Navigate to Home first
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 150); // wait a little so Home mounts
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const renderLinks = (isMobile = false) => (
    <>
      {homeSections.map((section) => (
        <button
          key={section.id}
          onClick={() => handleScrollTo(section.id)}
          className={`${isMobile
            ? "py-5 w-full text-2xl font-medium text-textPrimary hover:bg-accentPrimary"
            : "text-textPrimary hover:text-textPrimary/70 transition-colors duration-300"
            }`}
        >
          {section.name}
        </button>
      ))}

      {pages.map((page) => (
        <Link
          key={page.name}
          to={page.path}
          className={` relative ${isMobile
            ? "py-5 w-full text-2xl text-textPrimary font-medium hover:bg-accentPrimary"
            : "text-textPrimary hover:text-textPrimary/70 transition-colors duration-300"
            }`}
          onClick={() => setIsOpen(false)}
        >
          {page.name}

          {page.name == "Cart" && cart?.products?.length > 0 && <div className="bg-textPrimary text-white text-xs  top-0 -right-4 absolute w-4 h-4 rounded-full flex items-center justify-center  ">
            {cart.products.length}
          </div>}
        </Link>
      ))}
    </>
  );

  return (
    <nav className="relative z-10">
      {/* Desktop Navbar */}
      <div className="hidden md:flex justify-between items-center py-2 px-5 md:px-10 bg-accentPrimary">
        <div
          className="text-textPrimary text-3xl font-playfair font-bold cursor-pointer"
          onClick={() => handleScrollTo("/")}
        >
          Furniqlo
        </div>
        <div className="flex space-x-10 text-base font-medium">
          {renderLinks(false)}
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden flex justify-between items-center px-5 py-5 bg-accentPrimary ">
        <div className="text-3xl text-textPrimary font-playfair font-bold">
          Furniqlo
        </div>
        <button onClick={() => setIsOpen(true)}>
          <IoMdMenu size={30} />
        </button>
      </div>

      {/* Mobile Fullscreen Menu */}
      <div
        className={`fixed inset-0 min-h-screen overflow-y-scroll bg-white flex flex-col items-center gap-10 h-screen w-full z-50
          transition-transform duration-500 ease-in-out
          ${isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"}`}
      >
        <div className="flex items-center justify-between w-full px-5 pt-10">
          <div className=" text-textPrimary text-5xl font-playfair font-bold">
            Furniqlo
          </div>
          <button
            className="text-textPrimary"
            onClick={() => setIsOpen(false)}
          >
            <IoMdClose size={30} />
          </button>
        </div>


        <div className="flex flex-col  items-start md:items-center divide-y divide-textPrimary/70 w-full text-center">
          {renderLinks(true)}
        </div>
      </div>
    </nav>
  );
}
