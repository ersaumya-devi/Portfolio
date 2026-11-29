import { useState } from "react";
import { FaLinkedin, FaGithub, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-blue-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">

        {/* Logo */}
        <div>
          <img
            src="/Imeges/saumyalogos.jpg"
            alt="Logo"
            className="w-40 h-14 md:w-52 md:h-16 object-cover"
          />
        </div>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-8 font-semibold">
          <li>
            <a href="#home" className="hover:text-pink-500 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-pink-500 transition">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-pink-500 transition">
              Skills
            </a>
          </li>

          <li>
            <a href="#services" className="hover:text-pink-500 transition">
              Services
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-pink-500 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Social Icons */}
        <div className="flex items-center gap-4 md:gap-5 text-2xl">
          <a
            href="https://www.linkedin.com/in/saumyadevi85/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin className="text-blue-500 hover:scale-125 transition" />
          </a>

          <a
            href="https://github.com/ersaumya-devi"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub className="hover:text-pink-500 hover:scale-125 transition" />
          </a>

          <a
            href="https://wa.me/+919999999999"
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp className="text-green-500 hover:scale-125 transition" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden text-white text-2xl hover:text-pink-500 transition"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col items-center gap-4 bg-blue-950 border-t border-white/10 px-4 pb-4 font-semibold">
          <li>
            <a
              href="#home"
              className="hover:text-pink-500 transition"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="hover:text-pink-500 transition"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-pink-500 transition"
              onClick={() => setMenuOpen(false)}
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#services"
              className="hover:text-pink-500 transition"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-pink-500 transition"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
