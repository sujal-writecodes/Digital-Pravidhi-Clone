import React, { useState } from "react";
import { Menu, X, ShoppingCart, ChevronDown } from "lucide-react";
import logo from "../../assets/Images/cropped-DPLogo.webp";
import { Link } from "react-router-dom";

export const NavBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", link: "/" },
    { label: "About", link: "/about" },
    {
      label: "Services",
      link: "/services",
      dropdown: true,
      submenu: [
        { label: "Web Development", link: "/services/web" },
        { label: "App Development", link: "/services/app" },
        {
          label: "Digital Marketing / Content Creation",
          link: "/services/digital&content",
        },
        { label: "Graphic Designing", link: "/services/graphicdesign" },
      ],
    },
    { label: "Blog", link: "/blogs" },
    { label: "Contacts", link: "/contacts/" },
  ];

  const cartCount = 0;

  return (
    <nav className="bg-white shadow-sm top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link to="/">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Logo" className="w-50 h-13 object-cover" />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* IF DROPDOWN */}
                {item.dropdown ? (
                  <>
                    <a
                      href={item.link}
                      className="text-gray-700 hover:text-blue-500 font-medium flex items-center gap-1"
                    >
                      {item.label}
                      <ChevronDown size={16} />
                    </a>

                    {/* Submenu */}
                    <div
                      className="absolute left-0 top-full mt-2 w-52 bg-white shadow-lg rounded-md
                      opacity-0 group-hover:opacity-100 invisible group-hover:visible
                      transition-all duration-300 z-50 group-hover:translate-y-1"
                    >
                      {item.submenu.map((subItem, subIdx) => (
                        <a
                          key={subIdx}
                          href={subItem.link}
                          className="block px-4 py-2 text-gray-700 hover:bg-blue-500 hover:text-white"
                        >
                          {subItem.label}
                        </a>
                      ))}
                    </div>
                  </>
                ) : (
                  <a
                    href={item.link}
                    className="text-gray-700 hover:text-blue-500 font-medium"
                  >
                    {item.label}
                  </a>
                )}
              </div>
            ))}

            <button className="relative">
              <Link to="/cart">
                <ShoppingCart className="text-gray-700" size={22} />
              </Link>
              <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {menuItems.map((item, idx) => (
              <div key={idx} className="mb-2">
                <a
                  href={item.link}
                  className="block py-2 text-gray-700 hover:text-blue-500"
                >
                  {item.label}
                </a>

                {item.dropdown && (
                  <div className="pl-4 mt-1">
                    {item.submenu.map((subItem, subIdx) => (
                      <a
                        key={subIdx}
                        href={subItem.link}
                        className="block py-1 text-gray-600 hover:text-blue-500"
                      >
                        {subItem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};
