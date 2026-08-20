import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import logo from "../assets/images/logo.png";

const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Properties",
    path: "/properties",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Agents",
    path: "/agents",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return location.pathname.startsWith(path);
  };

  const closeMenu = () => {
    setMobileOpen(false);
  };

  return (
    <nav className="absolute left-0 right-0 top-0 z-50 border-b border-white/15 bg-[#071b31]/20 backdrop-blur-sm">

      {/* Desktop / Main Navbar */}
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Left Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center gap-2 text-white transition hover:text-[#d8bb7c]"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? (
            <X size={21} strokeWidth={1.5} />
          ) : (
            <Menu size={21} strokeWidth={1.5} />
          )}

          <span className="hidden text-[9px] uppercase tracking-[0.25em] sm:block">
            Menu
          </span>
        </button>

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="absolute left-1/2 -translate-x-1/2"
        >
          <img
            src={logo}
            alt="Meneto Logo"
            className="h-9 w-auto max-w-[150px] object-contain sm:h-10"
          />
        </Link>

        {/* Desktop Right */}
        <div className="ml-auto hidden items-center gap-6 md:flex">

          {/* Phone */}
          <a
            href="tel:+13127837000"
            className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-white/90 transition hover:text-[#d8bb7c]"
          >
            <Phone size={12} strokeWidth={1.5} />
            +1 312 783 7000
          </a>

          {/* Language */}
          <button className="flex items-center gap-1 text-[9px] uppercase tracking-[0.16em] text-white/90 transition hover:text-[#d8bb7c]">
            English
            <ChevronDown size={12} />
          </button>

          {/* Login */}
          <Link
            to="/login"
            className="rounded-full border border-white/50 px-5 py-2 text-[9px] uppercase tracking-[0.15em] text-white transition hover:bg-white hover:text-[#10233a]"
          >
            Login
          </Link>

          {/* Sign Up */}
          <Link
            to="/signup"
            className="rounded-full bg-[#d8bb7c] px-5 py-2 text-[9px] uppercase tracking-[0.15em] text-white transition hover:bg-[#c5a565]"
          >
            Sign Up
          </Link>

        </div>

        {/* Mobile Login */}
        <Link
          to="/login"
          className="ml-auto rounded-full border border-white/50 px-4 py-2 text-[8px] uppercase tracking-[0.15em] text-white md:hidden"
        >
          Login
        </Link>

      </div>

      {/* Mobile / Menu Panel */}
      <div
        className={`absolute left-0 right-0 top-[76px] overflow-hidden border-b border-white/10 bg-[#071b31] transition-all duration-300 ${
          mobileOpen
            ? "max-h-[600px] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >

        <div className="mx-auto max-w-[1200px] px-6 py-7">

          {/* Navigation Links */}
          <div className="flex flex-col">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={`border-b border-white/10 py-4 text-xs uppercase tracking-[0.2em] transition ${
                  isActive(link.path)
                    ? "text-[#d8bb7c]"
                    : "text-white/90 hover:text-[#d8bb7c]"
                }`}
              >
                {link.name}
              </Link>
            ))}

          </div>

          {/* Mobile Actions */}
          <div className="mt-6 flex flex-col gap-3">

            <a
              href="tel:+13127837000"
              className="flex items-center gap-2 text-xs text-white/70"
            >
              <Phone size={14} />
              +1 312 783 7000
            </a>

            <Link
              to="/signup"
              onClick={closeMenu}
              className="mt-2 rounded-md bg-[#d8bb7c] py-3 text-center text-xs uppercase tracking-[0.15em] text-white"
            >
              Create Account
            </Link>

          </div>

        </div>
      </div>

    </nav>
  );
}