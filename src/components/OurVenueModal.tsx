import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, X } from 'lucide-react';
import {
  MODAL_BACKDROP_TRANSITION,
  MODAL_PANEL_ANIMATE,
  MODAL_PANEL_EXIT,
  MODAL_PANEL_INITIAL,
} from '../utils/motion';

interface OurVenueModalProps {
  open: boolean;
  onClose: () => void;
}

const VENUE_OFFERS = [
  'Versatile seating arrangements',
  'Suitable for an array of activities',
  'Capacity of up to 120 people',
  'Wheelchair access to toilets',
  'Snacks and full bar',
  'Special catering available by arrangement',
];

export const OurVenueModal: React.FC<OurVenueModalProps> = React.memo(({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleEnquire = () => {
    onClose();
    window.setTimeout(() => {
      const target = document.getElementById('reservations');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="venue-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MODAL_BACKDROP_TRANSITION}
            onClick={onClose}
            className="absolute inset-0 bg-black/70"
          />

          <motion.div
            initial={MODAL_PANEL_INITIAL}
            animate={MODAL_PANEL_ANIMATE}
            exit={MODAL_PANEL_EXIT}
            className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-panel border border-ink/12 rounded-3xl shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Our Venue"
              className="sticky top-4 float-right mr-4 mt-4 z-20 w-9 h-9 rounded-full bg-canvas/80 hover:bg-ink/15 border border-ink/10 text-ink flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Venue Hero Banner */}
            <div className="relative h-48 sm:h-64 w-full overflow-hidden rounded-t-3xl -mt-[52px]">
              <img
                src="./images/venue/venue-banner.jpg"
                alt="Elevation Café Motueka Venue"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-7 px-6 text-center">
                <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#D4A96A] mb-2">
                  Our Venue
                </p>
                <h2
                  id="venue-modal-title"
                  className="font-serif text-3xl sm:text-5xl font-medium tracking-wide text-[#F7F5F0]"
                >
                  VENUE
                </h2>
              </div>
            </div>

            <div className="px-6 sm:px-10 py-10 space-y-12">
              {/* Section 1: Private Functions */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                    PRIVATE FUNCTIONS
                  </h3>
                  <p className="text-sm sm:text-[15px] text-ink/85 leading-relaxed">
                    Host your next function at Elevation Cafe in the heart of
                    Motueka &ndash; Elevation offers a fantastic venue for a wide
                    range of functions such as milestone celebrations (ie.
                    birthday parties, anniversaries &amp; weddings), your work or
                    organisation function. We will make it fun, easy and memorable
                    and cater for most budgets!
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleEnquire}
                      className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#9E1F1E] hover:bg-[#821817] text-[#F7F5F0] text-xs font-semibold tracking-[0.16em] uppercase transition-colors shadow-[0_8px_20px_rgba(158,31,30,0.35)]"
                    >
                      ENQUIRE NOW
                    </button>
                  </div>
                </div>
                <figure className="md:col-span-6">
                  <img
                    src="./images/venue/venue-private-functions.jpg"
                    alt="Elevation Cafe Motueka - Local Beer"
                    className="w-full rounded-2xl border border-ink/10 object-cover"
                  />
                </figure>
              </div>

              <div className="h-px bg-ink/10" />

              {/* Section 2: Quiz Nights / Fund Raiser Events */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                    QUIZ NIGHTS / FUND RAISER EVENTS
                  </h3>
                  <div className="text-sm sm:text-[15px] text-ink/85 leading-relaxed space-y-3">
                    <p>
                      Plan your next fundraiser event at Elevation Caf&eacute;. We
                      love our community and are always keen to support local
                      organisations.
                    </p>
                    <p>
                      We offer free advertisement for your fund raiser event on
                      all of Elevation Caf&eacute;s digital platforms.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleEnquire}
                      className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#9E1F1E] hover:bg-[#821817] text-[#F7F5F0] text-xs font-semibold tracking-[0.16em] uppercase transition-colors shadow-[0_8px_20px_rgba(158,31,30,0.35)]"
                    >
                      ENQUIRE NOW
                    </button>
                  </div>
                </div>
                <figure className="md:col-span-6">
                  <img
                    src="./images/venue/venue-quiz-nights.jpg"
                    alt="Elevation Cafe Motueka - Venue"
                    loading="lazy"
                    className="w-full rounded-2xl border border-ink/10 object-cover"
                  />
                </figure>
              </div>

              <div className="h-px bg-ink/10" />

              {/* Section 3: Our Venue Offers */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ink">
                    OUR VENUE OFFERS
                  </h3>
                  <ul className="space-y-2 text-sm sm:text-[15px] text-ink/85 leading-relaxed">
                    {VENUE_OFFERS.map((offer) => (
                      <li key={offer} className="flex items-start gap-2.5">
                        <span className="text-brass mt-0.5">&ndash;</span>
                        <span>{offer}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <a
                      href="tel:6435286103"
                      className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#9E1F1E] hover:bg-[#821817] text-[#F7F5F0] text-xs font-semibold tracking-[0.16em] uppercase transition-colors shadow-[0_8px_20px_rgba(158,31,30,0.35)]"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>CALL NOW</span>
                    </a>
                  </div>
                </div>
                <figure className="md:col-span-6">
                  <img
                    src="./images/venue/venue-offers.jpg"
                    alt="Elevation Cafe Motueka - Venue"
                    loading="lazy"
                    className="w-full rounded-2xl border border-ink/10 object-cover"
                  />
                </figure>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});

