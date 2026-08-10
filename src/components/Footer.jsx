import { navLinks, site } from "../siteConfig.js";
import { Container } from "./ui.jsx";
import { Wordmark } from "./Navbar.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink pb-10 pt-16 text-white">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark dark />
            <p className="mt-3 text-sm text-white/50">{site.tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="Footer">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-white/60 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-sm">
            {/* PLACEHOLDER links — set the real values in src/siteConfig.js */}
            <a
              href={site.linkedinUrl}
              className="text-white/60 transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-white/60 transition-colors hover:text-white"
            >
              {site.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
