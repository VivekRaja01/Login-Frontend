import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar({ email }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    navigate("/signin");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-b from-black via-black/80 to-transparent">
      <div className="flex justify-between items-center px-4 sm:px-8 md:px-12 py-4">
        {/* Logo */}
        <div
          onClick={() => navigate("/home")}
          className="text-2xl sm:text-3xl font-extrabold text-red-600 cursor-pointer tracking-wide"
        >
          NETFLIX
        </div>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center gap-5">
          {email && (
            <span className="text-gray-300 text-sm sm:text-base">{email}</span>
          )}
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-md text-sm font-semibold transition-all"
          >
            Logout
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="sm:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Dim Background Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 sm:hidden"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-16 right-4 bg-black/95 border border-gray-700 rounded-lg shadow-lg flex flex-col items-start px-6 py-4 gap-3 sm:hidden w-56 z-50 animate-fadeIn">
          {email && (
            <span className="text-gray-300 text-sm break-all">{email}</span>
          )}
          <button
            onClick={() => {
              setMenuOpen(false);
              handleLogout();
            }}
            className="bg-red-600 hover:bg-red-700 text-white w-full py-2 rounded-md text-sm font-semibold transition-all"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
