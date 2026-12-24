import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/brand';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-champagne/40 bg-ivory/95 backdrop-blur-md'
          : 'bg-ivory/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="group flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
        >
          <span className="font-editorial text-xl tracking-[0.16em] text-deep-brown sm:text-2xl">
            CHARMI PATEL
          </span>
          <span className="text-[10px] uppercase tracking-[0.26em] text-antique-gold">
            {BRAND.tagline}
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.18em] text-deep-brown/85 transition-colors hover:text-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-antique-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-champagne/60 text-deep-brown transition-colors hover:border-antique-gold hover:text-antique-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-antique-gold lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-champagne/40 bg-ivory px-5 py-6 lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 text-sm uppercase tracking-[0.18em] text-deep-brown transition-colors hover:text-antique-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-champagne/40 pt-4 text-[11px] leading-relaxed text-deep-brown/65">
            Unofficial concept demo by ErrorBite · {BRAND.location}
          </p>
        </nav>
      )}
    </header>
  );
}
