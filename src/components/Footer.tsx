import React from 'react';
import { ExternalLink, Facebook, Mail } from 'lucide-react';
import { ElevationLogo } from './ElevationLogo';
import { RESTAURANT_INFO } from '../data/menuData';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=218+High+Street,+Motueka,+New+Zealand';

export const Footer: React.FC = React.memo(() => {
  return (
    <footer
      id="footer"
      className="bg-footer border-t border-ink/10 py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-ink/[0.08]">
          {/* Mountain Emblem + Wordmark */}
          <a href="#hero" aria-label="Elevation Café Top">
            <ElevationLogo />
          </a>

          {/* Quick Anchor Links */}
          <nav className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-muted">
            <a href="#story" className="hover:text-ink transition-colors">
              About
            </a>
            <a href="#menu" className="hover:text-ink transition-colors">
              Menus
            </a>
            <a
              href="#reservations"
              className="hover:text-ink transition-colors"
            >
              Reservations
            </a>
            <a
              href={`tel:+6435286103`}
              className="hover:text-ink transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Get Directions + Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-card hover:border-brass/50 text-xs font-medium text-ink transition-colors"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5 text-brass" />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Elevation Café on Facebook"
              className="w-9 h-9 rounded-full glass-card hover:border-brass/50 flex items-center justify-center text-muted hover:text-ink transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${RESTAURANT_INFO.email}`}
              aria-label="Email Elevation Café"
              className="w-9 h-9 rounded-full glass-card hover:border-brass/50 flex items-center justify-center text-muted hover:text-ink transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted/75">
          <p>{RESTAURANT_INFO.copyright}</p>
          <p>{RESTAURANT_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
});
