import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faHistory,
  faList,
  faStickyNote,
  faCompass,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

const Links = [
  { id: 1, icon: <FontAwesomeIcon icon={faHeart} />, value: "Browse" },
  { id: 2, icon: <FontAwesomeIcon icon={faHistory} />, value: "Favorites" },
  { id: 3, icon: <FontAwesomeIcon icon={faList} />, value: "Playlists" },
  { id: 4, icon: <FontAwesomeIcon icon={faStickyNote} />, value: "Notes" },
  { id: 5, icon: <FontAwesomeIcon icon={faCompass} />, value: "Watch history" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navbarToggle = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden lg:flex items-center justify-center gap-4 mt-4">
        {Links.map((link) => (
          <button
            key={link.id}
            className="flex items-center gap-2 px-4 py-2 bg-slate-200 rounded-xl hover:bg-amber-900 hover:text-white transition-all"
          >
            {link.icon}
            <span>{link.value}</span>
          </button>
        ))}
      </div>
      <hr className="hidden lg:block mt-4" />

      
    </>
  );
};

export default Navbar;
