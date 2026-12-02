import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../utils/motion';

export const StorySection: React.FC = React.memo(() => {
  return (
    <section
      id="story"
      className="relative min-h-[520px] lg:min-h-[600px] flex items-center overflow-hidden bg-canvas border-t border-ink/[0.06]"
    >
      {/* Full-bleed dark kitchen hearth & steaming broth pot photograph on left/center */}
      <div className="absolute inset-0">
        <img
          src="./images/kitchen-hearth.jpg"
          alt="Glowing kitchen hearth and steaming broth pot at Elevation Café"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-left lg:object-center opacity-75 [html[data-theme=cream]_&]:opacity-60"
        />
        {/* Seamless CSS gradient mask fading into bg-canvas (stronger veil on mobile where text overlaps left photo) */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgb(var(--c-base) / 0.78) 0%, rgb(var(--c-base) / 0.9) 45%, rgb(var(--c-base) / 0.96) 100%)',
          }}
        />
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgb(var(--c-base) / 0.22) 0%, rgb(var(--c-base) / 0.62) 44%, rgb(var(--c-base) / 0.96) 72%, rgb(var(--c-base)) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-canvas to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas to-transparent" />
      </div>

      {/* Right-aligned editorial story copy */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="ml-auto max-w-xl text-left lg:text-right flex flex-col items-start lg:items-end"
        >
          <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-brass mb-4">
            Our Kitchen
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-ink leading-[1.14]">
            From morning coffee to evening broth
          </h2>

          <p className="mt-6 text-sm sm:text-base text-ink/80 leading-relaxed">
            In the heart of Motueka on High Street, Elevation Café brings
            together two culinary worlds under one warm roof. Mornings begin
            with fresh espresso, free-range Eggs Benedict, and Kiwi all-day
            favourites crafted with Tasman Bay produce.
          </p>

          <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
            As the day unfolds into lunch and Wednesday-to-Saturday dinners,
            our kitchen comes alive with slow-simmered Vietnamese Phở,
            charcoal-grilled Bún Chả, crispy Bánh Xèo, and fragrant herbs—served
            with unhurried hospitality seven days a week.
          </p>

          <a
            href="#reservations"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-brass transition-colors group"
          >
            <span className="border-b border-[#9E1F1E] pb-1 group-hover:border-brass transition-colors">
              Book a table
            </span>
            <ArrowRight className="w-4 h-4 text-brass transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
});


