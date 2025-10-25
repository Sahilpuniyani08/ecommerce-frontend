// src/components/Footer.jsx
import { useLocation, useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  // Home sections
  const homeSections = [
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  // Other pages
  const pages = [
    { name: "Shop", path: "/shop" }, // you can later replace with /shop if separate page
    { name: "Orders", path: "/orders" },
    { name: "Cart", path: "/cart" },
  ];

  const handleScrollTo = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="py-10 px-5  relative mt-10 overflow-hidden  bg-accentPrimary ">
        <p className="absolute  -bottom-5 md:-bottom-20  font-playfair z-10 left-[90%] md:left-1/2 -translate-x-1/2   text-[#F5F9FC]/40 text-[5rem] md:text-[9rem] font-semibold tracking-normal">
          Furniqlo
        </p>
      <div className="max-w-7xl relative z-20  mx-auto flex flex-col md:flex-row gap-8 ">
        {/* Left (40%) */}
        <div className="w-full md:w-2/5">
          <h1 className="text-textPrimary text-4xl font-playfair tracking-wide font-semibold md:w-[70%]">
            Furniture
          </h1>
          <p className="text-sm font-medium text-textPrimary md:w-[55%] mt-3">
            Discover luxurious, high-quality furniture crafted for comfort and style
          </p>
        </div>

        {/* Right (60%) */}
        <div className="w-full md:w-3/5 flex flex-col sm:flex-row gap-10">
          {/* Quick Links */}
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-textPrimary mb-4">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              {homeSections.map((section) => (
                <li
                  key={section.id}
                  className="cursor-pointer hover:text-accentPrimary transition-colors"
                  onClick={() => handleScrollTo(section.id)}
                >
                  {section.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-textPrimary mb-4">Navigate</h2>
            <ul className="space-y-2 text-sm">
              {pages.map((page) => (
                <li
                  key={page.name}
                  className="cursor-pointer hover:text-accentPrimary transition-colors"
                  onClick={() => navigate(page.path)}
                >
                  {page.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
