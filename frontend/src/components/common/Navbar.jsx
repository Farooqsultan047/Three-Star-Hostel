import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/home" },
    { name: "About", path: "/about" },
    {name: "Room", path: "/room"},
    { name: "Gallery", path: "/roomGallery" },
    { name: "Facilities", path: "/facilities" },
    { name: "Student", path: "/student" },
    { name: "Fees", path: "/fees" },
    { name: "Complaint", path: "/complaints" },
    { name: "Contact Us", path: "/contact" },
    
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <NavLink
            to="/home"
            className="text-2xl font-bold text-blue-600"
          >
            🛏️3S Hostel
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">

            <ul className="flex items-center gap-6 text-gray-700 font-medium">

              {navLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive
                        ? "text-blue-600 font-semibold"
                        : "hover:text-blue-600 transition"
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}

            </ul>

            {/* Buttons */}
            <div className="flex gap-3">

              <NavLink to="/login">
                <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
                  Login
                </button>
              </NavLink>

              <NavLink to="/register">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  Register
                </button>
              </NavLink>

            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 border-t pt-4">

            <ul className="flex flex-col gap-4">

              {navLinks.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      isActive
                        ? "text-blue-600 font-semibold"
                        : "text-gray-700"
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}

            </ul>

            <div className="flex flex-col gap-3 mt-5">

              <NavLink to="/login">
                <button className="w-full py-2 border border-blue-600 text-blue-600 rounded-lg">
                  Login
                </button>
              </NavLink>

              <NavLink to="/register">
                <button className="w-full py-2 bg-blue-600 text-white rounded-lg">
                  Register
                </button>
              </NavLink>

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;