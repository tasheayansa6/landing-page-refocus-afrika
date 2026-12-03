import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks, REGISTRATION_URL } from "../../data/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const activeHash = location.pathname === "/" ? location.hash : "";

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handlePointerDown(event) {
      if (!event.target.closest("header")) setMenuOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    function handleResize() {
      if (window.matchMedia("(min-width: 1024px)").matches) setMenuOpen(false);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function isActiveLink(to) {
    if (to === "/") return location.pathname === "/" && !activeHash;
    return location.pathname === "/" && activeHash === to.slice(to.indexOf("#"));
  }

  function linkClasses(to) {
    return isActiveLink(to)
      ? "transition-colors py-space-sm text-primary font-bold border-b-2 border-secondary-container"
      : "font-label-button text-label-button text-on-surface-variant hover:text-primary transition-colors py-space-sm";
  }

  return (
    <header className="fixed top-9 sm:top-10 inset-x-0 z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 w-full px-4 sm:px-8 lg:px-margin-desktop flex items-center justify-between gap-4 sm:gap-gutter">
        <Link
          className="flex items-center gap-space-sm group shrink-0"
          to="/"
          onClick={() => setMenuOpen(false)}
        >
          <div className="w-3 h-5 bg-secondary-container rounded-xs transition-transform group-hover:scale-110" />
          <div className="flex flex-col gap-1">
            <span className="font-label-eyebrow text-[11px] sm:text-label-eyebrow tracking-widest text-primary uppercase whitespace-nowrap leading-none">
              Ethiopian Youth AI
            </span>
            <span className="font-body-sm text-[12px] sm:text-body-sm tracking-tight text-on-surface-variant font-semibold whitespace-nowrap leading-tight">
              Empowerment Initiative
            </span>
          </div>
        </Link>

        <nav
          id="nav-menu"
          aria-label="Main navigation"
          className={
            menuOpen
              ? "absolute inset-x-0 top-full z-40 flex h-auto flex-col items-start gap-2 bg-surface px-6 py-4 shadow-lg lg:static lg:h-full lg:flex-row lg:items-center lg:justify-end lg:gap-space-lg lg:bg-transparent lg:p-0 lg:text-sm lg:shadow-none"
              : "hidden items-center justify-end gap-2 text-xs lg:flex lg:gap-space-lg lg:text-sm"
          }
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={linkClasses(link.to)}
              aria-current={isActiveLink(link.to) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-space-md shrink-0">
          <button
            id="nav-toggle"
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-primary transition-colors"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span
              className="material-symbols-outlined text-2xl"
              style={{ fontVariationSettings: "'FILL' 0" }}
            >
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
          <a
            className="hidden sm:inline-flex items-center justify-center bg-secondary-container text-on-secondary font-label-button text-label-button uppercase px-space-md py-space-sm rounded-full transition-colors hover:bg-primary-container hover:text-on-primary"
            href={REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register Now
          </a>
        </div>
      </div>

      <div className="w-full h-px overflow-hidden text-outline-variant/30">
        <svg
          className="w-full h-2 fill-none stroke-current stroke-1"
          preserveAspectRatio="none"
          viewBox="0 0 1200 4"
        >
          <path d="M0,2 Q300,0 600,2 T1200,2" />
        </svg>
      </div>
    </header>
  );
}
