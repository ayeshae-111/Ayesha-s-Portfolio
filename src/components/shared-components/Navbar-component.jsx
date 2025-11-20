import React, { useState } from "react";

function NavbarComponent() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-white shadow-md p-4 w-[92%] max-w-6xl mx-auto z-50 rounded-2xl backdrop-blur-xl border border-white/30 flex items-center justify-between px-5 py-3 animate-fadeIn">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 text-xl font-bold">
          <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-md logo-circle">
            AE
          </div>
          Ayesha Elahi
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 text-gray-700 text-sm font-medium">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="contact-btn">Contact</a>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 rounded-lg focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className={`w-7 h-7 transition-transform ${menuOpen ? "rotate" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </header>

      {menuOpen && (
        <div className="md:hidden mt-3 rounded-2xl backdrop-blur-xl bg-white/50 border border-white/30 shadow-xl overflow-hidden mobile-menu">
          <nav className="flex flex-col p-4 text-gray-700 text-base">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      )}

      {/* CSS inside same file */}
      <style>{`
        /* Logo gradient */
        .logo-circle {
          background: linear-gradient(135deg, #fbc2eb, #a6c1ee, #c3a6f1);
          color: #4b5563;
          font-weight: 600;
        }

        /* Navigation links hover */
        nav a {
          transition: color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        }
        nav a:hover {
          color: #a6c1ee;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }

        /* Contact button gradient */
        .contact-btn {
          padding: 0.5rem 1rem;
          border-radius: 1rem;
          background: linear-gradient(to right, #fbc2eb, #a6c1ee);
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }
        .contact-btn:hover {
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          transform: translateY(-2px);
        }

        /* Animations */
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mobile-menu {
          animation: slideDown 0.4s ease-out;
        }

        /* Hamburger rotation */
        .rotate {
          transform: rotate(90deg);
        }
      `}</style>
    </>
  );
}

export default NavbarComponent;
