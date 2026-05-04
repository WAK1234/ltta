import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons";

const navLinks = ["CONTENT", "COMMUNITY FEED", "EVENTS", "BALI"];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navbarToggle = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between h-20 px-6 relative">
        <a href="#" className="text-2xl font-bold font-serif tracking-wide">
          LTTA
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-x-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="text-base font-semibold text-black hover:text-amber-900 transition-all"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Buttons */}
        <div className="flex items-center gap-2 relative">
          <button className="hidden lg:block px-8 py-2.5 bg-slate-200 text-base font-semibold rounded-md">
            Sign in
          </button>

          <button className="px-6 py-2.5 bg-amber-900 text-base font-semibold text-white rounded-md">
            Join
          </button>

          {/* Mobile Toggle Button next to Join */}
          <div
            className="lg:hidden bg-slate-200 text-black cursor-pointer text-2xl p-2 rounded ml-2"
            onClick={navbarToggle}
          >
            {isOpen ? (
              <FontAwesomeIcon icon={faTimes} />
            ) : (
              <FontAwesomeIcon icon={faBars} />
            )}
          </div>
        </div>
      </div>

      <hr className="border-t border-gray-200" />

      {/* Mobile Side Menu */}
      {isOpen && (
        
        <nav className="absolute top-20 right-6 w-full min-h-screen bg-white flex flex-col items-start gap-4 pl-16 lg:hidden  z-50">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="py-1 px-2 text-lg w-full text-left hover:underline transition-all"
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </>
  );
};

export default Header;
