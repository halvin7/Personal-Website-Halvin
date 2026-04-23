import { useState, useEffect } from "react";
import { NAV_LINKS, CONTACT } from "../data";
import { cn } from "../lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const id = href.replace("#", "");
    setActive(id);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#0d0d1a]/90 backdrop-blur-xl border-b border-[rgba(99,102,241,0.12)] shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNav(e, "#home")}
          className="flex items-center gap-2 font-bold text-white text-lg hover:text-indigo-400 transition-colors"
        >
          <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 font-mono text-sm font-bold">
            &lt;/&gt;
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className={cn(
                  "text-sm font-medium transition-colors duration-200 relative py-1",
                  "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-indigo-500 after:rounded-full after:transition-all after:duration-250",
                  active === id
                    ? "text-indigo-400 after:w-full"
                    : "text-slate-400 hover:text-white after:w-0 hover:after:w-full",
                )}
              >
                {link.label}
                {active === id && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-500" />
                )}
              </a>
            );
          })}
        </nav>

        {/* CTA */}
        <a
          href={CONTACT.cv}
          download
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(99,102,241,0.35)]"
        >
          Download CV
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </a>

        {/* Burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span
            className={cn(
              "block w-6 h-0.5 bg-white rounded transition-transform duration-250",
              menuOpen && "translate-y-2 rotate-45",
            )}
          />
          <span
            className={cn(
              "block w-6 h-0.5 bg-white rounded transition-opacity duration-250",
              menuOpen && "opacity-0",
            )}
          />
          <span
            className={cn(
              "block w-6 h-0.5 bg-white rounded transition-transform duration-250",
              menuOpen && "-translate-y-2 -rotate-45",
            )}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#12121f]/98 backdrop-blur-xl border-b border-[rgba(99,102,241,0.12)] px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-slate-300 hover:text-indigo-400 py-2 text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT.cv}
            download
            className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
