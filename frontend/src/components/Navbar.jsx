/**
 * Navbar - Netflix-style navigation with centered menu
 */
import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { IMAGES } from "../constants/images";

const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`navbar__link text-sm transition ${
        isActive
          ? "text-white navbar__link--active"
          : "text-white hover:text-gray-300"
      }`}
    >
      {children}
    </Link>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setShowDropdown(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/");
    setShowDropdown(false);
  };

  return (
    <nav
      className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "navbar--scrolled py-2 bg-netflix-dark"
          : "bg-transparent py-4"
      }`}
    >
      {/* 3 COLUMN GRID */}
      <div className="max-w-[1800px] mx-auto px-4 md:px-8 grid grid-cols-3 items-center">
        {/* LEFT - LOGO */}
        <div className="flex items-center">
          <Link to="/" className="navbar__logo flex items-center">
            <img
              src={`${IMAGES.sv}`}
              alt="StreamVault"
              className="h-8 md:h-10 w-auto object-contain hover:scale-105 transition-transform duration-300"
              loading="eager"
            />
          </Link>
        </div>

        {/* CENTER - NAV LINKS */}
        <div className="hidden md:flex justify-center gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/search">Search</NavLink>

          <Link
            to="/about"
            className="navbar__link text-sm text-white hover:text-gray-300 transition"
          >
            About
          </Link>

          <Link
            to="/help"
            className="navbar__link text-sm text-white hover:text-gray-300 transition"
          >
            Help
          </Link>

          {user && (
            <>
              <NavLink to="/watchlist">My List</NavLink>

              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="text-sm text-amber-400 hover:text-amber-300 transition"
                >
                  Admin
                </Link>
              )}
            </>
          )}
        </div>

        {/* RIGHT - PROFILE / AUTH */}
        <div className="flex justify-end items-center gap-4">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 p-1 rounded hover:bg-white/10 transition"
              >
                <div className="navbar__avatar w-8 h-8 rounded bg-netflix-red flex items-center justify-center text-sm font-bold">
                  {user.email?.[0]?.toUpperCase() || "U"}
                </div>
              </button>

              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="navbar__dropdown absolute right-0 mt-2 w-48 py-2 bg-netflix-dark rounded-lg border border-white/10"
                  >
                    <Link
                      to="/profiles"
                      onClick={() => setShowDropdown(false)}
                      className="block px-4 py-2 text-sm text-white hover:bg-white/10 transition"
                    >
                      Manage Profiles
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-white/10 text-red-400 transition"
                    >
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="navbar__link text-sm text-white hover:text-gray-300 transition"
              >
                Sign In
              </Link>

              <Link
                to="/register"
                className="navbar__btn-primary px-4 py-2 bg-netflix-red text-white text-sm font-medium rounded hover:bg-red-600 transition"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
