import { useEffect, useState } from "react";
import { navLinks, site } from "../siteConfig.js";
import { Button, Container } from "./ui.jsx";

export function Wordmark({ dark = false }) {
  return (
    <a
      href="#top"
      className={`flex items-baseline gap-1 text-lg font-bold tracking-tight ${
        dark ? "text-white" : "text-ink"
      }`}
    >
      Commerit
      <span className="inline-block h-1.5 w-1.5 rounded-[2px] bg-accent" />
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-ink/8 bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between sm:h-18">
        <Wordmark />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/60 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <Button href={site.bookingUrl} className="px-5 py-2.5">
            Book an AI Assessment
          </Button>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? (
              <path d="M5 5l14 14M19 5 5 19" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </Container>

      {menuOpen && (
        <nav
          className="border-t border-ink/8 bg-paper px-5 pb-6 pt-2 md:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b border-ink/5 py-3.5 text-base font-medium text-ink/80"
            >
              {link.label}
            </a>
          ))}
          <Button
            href={site.bookingUrl}
            onClick={() => setMenuOpen(false)}
            className="mt-5 w-full"
          >
            Book an AI Assessment
          </Button>
        </nav>
      )}
    </header>
  );
}
