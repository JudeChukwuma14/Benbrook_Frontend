import { Menu, ShoppingCart, X } from "lucide-react";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/images/Logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Product", to: "/product" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ];

  const navStyle = ({ isActive }) =>
    `relative font-medium transition-colors duration-300 pb-1 text-sm ${isActive
      ? "text-white after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white"
      : "text-white/80 hover:text-white"
    }`;

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-blue-500/90 backdrop-blur-md shadow-2xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <NavLink to="/" onClick={closeMenu} className="flex items-center shrink-0">
            <img
              src={logo}
              alt="Logo"
              className="h-10 w-auto object-contain"
            />
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={navStyle}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-7">
            <NavLink
              to="/cart"
              className="text-white hover:text-blue-100 transition-colors duration-300"
            >
              <ShoppingCart size={22} />
            </NavLink>

            <NavLink
              to="/login"
              className="bg-white text-blue-600 hover:bg-blue-50 rounded-lg px-5 py-2 font-semibold transition-colors duration-300 text-sm shadow-sm"
            >
              Login
            </NavLink>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-md text-white hover:bg-blue-600/50 transition-colors duration-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen
            ? "max-h-128 opacity-100"
            : "max-h-0 opacity-0"
          } bg-blue-600/95 border-t border-white/10`}
      >
        <nav className="flex flex-col px-4 py-4 gap-2">
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg font-medium text-sm transition-colors duration-300 ${isActive
                  ? "bg-white/15 text-white"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          {/* Mobile Cart & Login */}
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/10">
            <NavLink
              to="/cart"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 flex-1 py-2.5 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              <ShoppingCart size={20} />
              <span className="text-sm font-medium">Cart</span>
            </NavLink>

            <NavLink
              to="/login"
              onClick={closeMenu}
              className="flex-1 text-center bg-white text-blue-600 hover:bg-blue-50 rounded-lg px-5 py-2.5 font-semibold transition-colors duration-300 text-sm"
            >
              Login
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;