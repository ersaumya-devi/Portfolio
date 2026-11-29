import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-blue-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">

        {/* Logo */}
        <div>
          <img
            src="/Imeges/saumyalogos.jpg"
            alt="Logo"
            className="w-40 h-16 object-cover md:w-52"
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
        <div className="flex items-center gap-5 text-2xl">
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
        </div>
      </div>
    </nav>
  );
}