import React from "react";

const links = [
  "Store",
  "Mac",
  "iPad",
  "iPhone",
  "Watch",
  "AirPods",
  "TV & Home",
  "Entertainment",
  "Accessories",
  "Support",
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-black/5">
      <nav
        className="mx-auto max-w-[980px] px-4 h-12 md:h-14 flex items-center justify-between text-sm"
        aria-label="Global"
      >
        {/* Apple logo (simple circle placeholder — replace with SVG if you have) */}
        <a href="#" className="shrink-0" aria-label="Apple">
          <span className="inline-block h-5 w-5 rounded-full bg-black" />
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-5 lg:gap-6 text-gray-700">
          {links.map((item) => (
            <li key={item}>
              <a
                href="#"
                className="hover:text-black transition-colors"
                aria-label={item}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Right icons (search/bag placeholders) */}
        <div className="hidden md:flex items-center gap-4 text-gray-700">
          <button aria-label="Search" className="hover:text-black">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="7" strokeWidth="2" />
              <path d="M20 20l-3.5-3.5" strokeWidth="2" />
            </svg>
          </button>
          <button aria-label="Bag" className="hover:text-black">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor">
              <path d="M6 7h12l-1 12H7L6 7Z" strokeWidth="2" />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" strokeWidth="2" />
            </svg>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden" aria-label="Open menu">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor">
            <path d="M3 6h18M3 12h18M3 18h18" strokeWidth="2" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
