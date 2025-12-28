import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full flex justify-center mt-6">
      {/* Floating Navbar Container */}
      <nav className="w-full max-w-7xl bg-white rounded-2xl shadow-lg px-6 py-4 flex items-center justify-between">
        
        {/* Logo + Role */}
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-bold text-green-700">
            Nirog<span className="text-gray-800">Bharat</span>
          </Link>
          <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700 font-medium">
            Patient
          </span>
        </div>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
          <Link to="/about" className="hover:text-green-600 transition">
            About
          </Link>
          <Link to="/doctors" className="hover:text-green-600 transition">
            Find Doctor
          </Link>
          <Link to="/contact" className="hover:text-green-600 transition">
            Contact
          </Link>
        </div>

        {/* Profile Dropdown */}
        <div className="relative flex items-center gap-2" ref={dropdownRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-100 transition"
          >
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold">
              P
            </div>

            {/* Arrow */}
            <svg
              className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                open ? "rotate-180" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {open && (
            <div className="absolute right-0 top-14 w-56 bg-white rounded-xl shadow-lg py-2 z-50">
              <Link
                to="/profile"
                className="block px-4 py-2 text-gray-700 hover:bg-green-50"
              >
                My Profile
              </Link>
              <Link
                to="/appointments"
                className="block px-4 py-2 text-gray-700 hover:bg-green-50"
              >
                My Appointments
              </Link>
              <Link
                to="/records"
                className="block px-4 py-2 text-gray-700 hover:bg-green-50"
              >
                Medical Records
              </Link>

              <div className="border-t my-2 bg-gray-200"></div>

              <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50">
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
