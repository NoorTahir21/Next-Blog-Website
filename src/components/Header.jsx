"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About us", href: "/about" },
    { name: "Features", href: "/features" },
    { name: "Pricing", href: "/pricing" },
    { name: "FAQ", href: "/faq" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header className="bg-[#1C1E53] text-white">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between px-6 py-5">
        {/* Logo */}
        <div className="text-xl font-semibold tracking-wide">
          {"{Finsweet}"}
        </div>

        {/* Navigation and Button */}
        <div className="hidden md:flex items-center space-x-8">
          <nav className="flex space-x-8 text-sm font-medium">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-base text-[#BBBBCB] hover:text-white px-1"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            className="text-white border border-white rounded-full px-8 py-4 text-sm font-medium hover:bg-white hover:text-[#1C1E53] transition"
          >
            Contact us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/*Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1C1E53] px-6 pb-4 space-y-4">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block text-base text-[#BBBBCB] hover:text-white"
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-block border border-white rounded-full px-5 py-2 text-sm font-medium text-white hover:bg-white hover:text-[#1C1E53] transition"
          >
            Contact us
          </Link>
        </div>
      )}
    </header>
  );
}
