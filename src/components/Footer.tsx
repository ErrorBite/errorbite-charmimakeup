import { Instagram, MapPin } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/brand';

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-champagne/40 bg-ivory py-14 text-deep-brown sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl tracking-[0.16em] text-deep-brown">
              CHARMI PATEL
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-antique-gold">
              {BRAND.businessName}
            </p>

            <div className="mt-5 space-y-2.5 text-sm text-deep-brown/80">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-antique-gold" aria-hidden="true" />
                <span>{BRAND.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="h-4 w-4 shrink-0 text-antique-gold" aria-hidden="true" />
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-champagne underline-offset-4 transition-colors hover:text-antique-gold"
                >
                  {BRAND.instagramHandleLabel}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-deep-brown/80 transition-colors hover:text-antique-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-antique-gold">
              Concept & Attribution
            </p>
            <p className="mt-4 text-xs leading-relaxed text-deep-brown/75">
              {BRAND.unofficialNotice}
            </p>
            <p className="mt-4 text-xs text-deep-brown/85">
              Website concept by{' '}
              <a
                href={BRAND.agencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-antique-gold underline-offset-4 hover:text-antique-gold"
              >
                {BRAND.agencyName}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-champagne/40 pt-6 text-[11px] text-deep-brown/60 sm:flex-row sm:items-center">
          <p>Unofficial Demo · {BRAND.businessName}</p>
          <p>Website concept by {BRAND.agencyName} · errorbite.in</p>
        </div>
      </div>
    </footer>
  );
}
