import { Link, useLocation } from "react-router-dom";
import { FaUserMd, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/stores", label: "Stores" },
    { path: "/contact", label: "Contact" },
  ];

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#40A2E3] rounded-full flex items-center justify-center">
              <FaUserMd className="text-white text-lg" />
            </div>
            <span className="text-2xl font-bold text-[#0D9276]">MediFind AI</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`relative px-3 py-2 transition-all duration-300 font-medium ${
                    isActivePath(item.path)
                      ? "text-[#0D9276]"
                      : "text-gray-700 hover:text-[#0D9276]"
                  }`}
                >
                  {item.label}
                  {isActivePath(item.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0D9276] rounded-full"></span>
                  )}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/pharmacy-login"
                className="bg-[#40A2E3] text-white px-6 py-2 rounded-full hover:bg-[#0D9276] transition-all duration-300 transform hover:scale-105 shadow-lg font-medium"
              >
                Pharmacy Login
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700 hover:text-[#0D9276] transition-colors p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-lg transition-all duration-300 ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="p-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActivePath(item.path)
                    ? "bg-[#BBE2EC] text-[#0D9276] font-semibold"
                    : "text-gray-700 hover:bg-[#FFF6E9] hover:text-[#0D9276]"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/pharmacy-login"
              className="block bg-[#40A2E3] text-white px-4 py-3 rounded-lg text-center hover:bg-[#0D9276] transition-colors font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Pharmacy Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}