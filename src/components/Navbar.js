import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-black/60 backdrop-blur-md border-b border-zinc-200 dark:border-emerald-400/10 shadow-lg shadow-emerald-500/10 text-black dark:text-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center">
        <div className="text-xl font-bold tracking-wide text-emerald-600 dark:text-emerald-400">
          Sait Yağız Kaplan
        </div>
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        <ul className="hidden md:flex gap-6 text-sm font-semibold">
          {[
            { label: "Anasayfa", href: "#hero" },
            { label: "Ben Kimim?", href: "#about" },
            { label: "Yetenekler", href: "#skills" },
            { label: "Portfolyo", href: "#portfolio" },
            { label: "İletişim", href: "#contact" },
          ].map(({ label, href }) => (
            <li key={href} className="group">
              <a
                href={href}
                className="relative inline-block text-black dark:text-white hover:text-emerald-500 dark:hover:text-emerald-400 transition-all duration-300"
              >
                <span className="relative z-10">{label}</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-full" />
              </a>
            </li>
          ))}
        </ul>
        <div
          onClick={() => setDarkMode(!darkMode)}
          className={`ml-6 relative w-44 h-12 rounded-full cursor-pointer shadow-inner font-semibold text-sm flex items-center justify-center transition-all duration-300
            ${darkMode ? "bg-emerald-600 text-white" : "bg-emerald-200 text-emerald-800"}
          `}
        >
          <div className="absolute inset-0 flex items-center justify-center w-full z-10 pointer-events-none">
            <span
              className={`transition-opacity duration-300 absolute ${
                darkMode ? "left-6 opacity-100" : "right-6 opacity-0"
              }`}
            >
              NIGHTMODE
            </span>
            <span
              className={`transition-opacity duration-300 absolute ${
                darkMode ? "left-6 opacity-0" : "right-6 opacity-100"
              }`}
            >
              DAYMODE
            </span>
          </div>
          <div
            className={`absolute top-1 w-10 h-10 bg-white rounded-full shadow-md z-20 transition-all duration-500 transform flex items-center justify-center text-xl
              ${darkMode ? "left-[132px]" : "left-1"}
            `}
          >
            {darkMode ? "🌙" : "☀️"}
          </div>
        </div>
      </div>
      {menuOpen && (
        <ul className="flex flex-col items-center md:hidden mt-4 gap-4 text-sm font-semibold bg-white dark:bg-black px-6 py-4 rounded-b-lg shadow-md border-t border-zinc-200 dark:border-emerald-400/10">
          {[
            { label: "Anasayfa", href: "#hero" },
            { label: "Ben Kimim?", href: "#about" },
            { label: "Yetenekler", href: "#skills" },
            { label: "Portfolyo", href: "#portfolio" },
            { label: "İletişim", href: "#contact" },
          ].map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-black dark:text-white hover:text-emerald-500 dark:hover:text-emerald-400 transition-all duration-300"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;