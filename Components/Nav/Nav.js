"use client"

import { useState } from "react";
import { Menu, X } from "lucide-react";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Curriculum", link: "/curriculum" },
    { name: "Admissions", link: "/admissions" },
    { name: "Academics", link: "/academics" }
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full backdrop-blur-3xl pt-3">
      {/* Main bar */}
      <div className="flex items-center justify-between px-5 md:px-10">
        {/* Logo */}
        <div className="h-16 w-20">
          <img
            src="logo.png"
            className="h-full w-full object-cover"
            alt="Logo"
          />
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-10">
            {links.map((link) => (
              <li
                key={link.name}
                className="cursor-pointer hover:opacity-70 transition-opacity"
              >
                <a href={link.link}>{link.name}</a>
              </li>
            ))}
          </ul>
          <button className="bg-[#333333] py-3 px-5 rounded-full text-white hover:bg-black transition-colors">
            <a href="/contact">Contact Us</a>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-start gap-4 px-6 pb-6 pt-2 backdrop-blur-3xl">
          <ul className="flex flex-col gap-4 w-full">
            {links.map((link) => (
              <li
                key={link}
                className="text-lg font-medium cursor-pointer hover:opacity-70 transition-opacity border-b border-black/10 pb-3"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </li>
            ))}
          </ul>
          <button className="bg-[#333333] py-3 px-6 rounded-full text-white w-full hover:bg-black transition-colors">
            Contact Us
          </button>
        </div>
      )}
    </nav>
  );
};

export default Nav;
