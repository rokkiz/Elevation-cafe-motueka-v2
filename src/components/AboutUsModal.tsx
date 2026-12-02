import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import {
  MODAL_BACKDROP_TRANSITION,
  MODAL_PANEL_ANIMATE,
  MODAL_PANEL_EXIT,
  MODAL_PANEL_INITIAL,
} from '../utils/motion';

interface AboutUsModalProps {
  open: boolean;
  onClose: () => void;
}

export const AboutUsModal: React.FC<AboutUsModalProps> = React.memo(({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-modal-title"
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
              aria-label="Close About Us"
              className="sticky top-4 float-right mr-4 mt-4 z-20 w-9 h-9 rounded-full bg-canvas/80 hover:bg-ink/15 border border-ink/10 text-ink flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="px-6 sm:px-10 pt-10 pb-10">
              <p className="text-center text-[11px] font-semibold tracking-[0.26em] uppercase text-brass mb-3">
                About Us
              </p>
              <h2
                id="about-modal-title"
                className="text-center font-serif text-3xl sm:text-5xl font-medium tracking-wide text-ink"
              >
                OUR STORY
              </h2>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
                {/* Left column: pictures & quote */}
                <div className="md:col-span-5 space-y-6">
                  <figure>
                    <img
                      src="./images/about/group-photo.jpg"
                      alt="Chinh, Huy and the Elevation Café team"
                      className="w-full rounded-2xl border border-ink/10"
                    />
                  </figure>
                  <p className="text-sm text-muted leading-relaxed">
                    Chinh, Huy and the team with an emphasis on providing excellent
                    service to each and every customer.
                  </p>

                  <blockquote className="border-l-2 border-[#9E1F1E] pl-4 font-serif text-lg sm:text-xl italic text-ink leading-snug">
                    For Chinh and Huy, Elevation Café is not just a business — it’s a
                    home for the community, built on care, hard work, and a genuine
                    love of hospitality.
                  </blockquote>

                  <figure>
                    <img
                      src="./images/about/bun-cha.jpg"
                      alt="Bun Cha (Hanoi-style Grilled Pork Noodle)"
                      loading="lazy"
                      className="w-full rounded-2xl border border-ink/10"
                    />
                    <figcaption className="mt-2 text-xs text-muted text-right">
                      BUN CHA (Hanoi-style Grilled Pork Noodle)
                    </figcaption>
                  </figure>

                  <figure>
                    <img
                      src="./images/about/banh-xeo.jpg"
                      alt="Banh Xeo (Crispy Pan Cake)"
                      loading="lazy"
                      className="w-full rounded-2xl border border-ink/10"
                    />
                    <figcaption className="mt-2 text-xs text-muted text-right">
                      BANH XEO (Crispy Pan Cake)
                    </figcaption>
                  </figure>
                </div>

                {/* Right column: story text */}
                <div className="md:col-span-7 text-sm sm:text-[15px] text-ink/85 leading-relaxed space-y-5">
                  <h3 className="font-serif text-xl sm:text-2xl text-ink">
                    Welcome to Elevation Café
                  </h3>
                  <p>
                    "Xin chao!" Warm greetings from Chinh and Huy, the new owners of the
                    Café whose journey brings together a love of food, people, and
                    community. Both have a deep love for food and cooking, especially
                    flavors connected to local culture and their home roots. That shared
                    passion sparked the idea of starting a local café and restaurant
                    together. After months of searching for the right business to
                    purchase, Elevation Café stood out as the perfect fit — a well known
                    café with 15 years of history and a strong reputation for quality
                    coffee and local food.
                  </p>

                  <h3 className="font-serif text-xl sm:text-2xl text-ink pt-2">
                    Chinh and Huy’s stories …
                  </h3>
                  <p>
                    Chinh grew up in Vietnam, starting her career as a high school
                    chemistry teacher. She later discovered a passion for hospitality,
                    running a café for several years in her home town. Taking her new
                    adventure to New Zealand in 2016, Chinh then studied horticulture and
                    floristry in Nelson. Her love for gardening and nurturing growth now
                    shapes the warm, plant-focused atmosphere of Elevation Café. Chinh is
                    passionate about becoming a skilled barista and delivering top-quality
                    coffee to her customers. Each morning, she greets everyone with a
                    radiant smile.
                  </p>
                  <p>
                    Huy’s journey is guided by food and creativity. Raised in a family
                    rich with cooking traditions, his love for food began at home and grew
                    into a lifelong passion. After spending years honing his craft at an
                    Asian restaurant in Nelson, Huy has taken the exciting step of owning
                    and running Elevation Café Motueka together with his best friend,
                    Chinh. Creative, driven, and deeply inspired by his roots, Huy loves
                    developing new dishes and sharing authentic Vietnamese flavours with
                    his community — serving not just meals, but stories, warmth, and soul
                    in every bite.
                  </p>

                  <blockquote className="border-l-2 border-brass pl-4 font-serif italic text-ink">
                    There is nothing more rewarding than gathering fresh produce and
                    turning it into mouth-water delicacies, and then spending hours
                    savouring the textures and flavours.
                  </blockquote>

                  <p>
                    While Huy has proudly continued the café’s much-loved Kiwi menu from
                    the previous owners, his dream has always been to introduce
                    Vietnamese dishes to the local community. It’s been a journey filled
                    with challenges — but also great reward — as he brings bold new
                    flavours on board, blending tradition with innovation and inviting
                    Motueka community to experience the tastes of Vietnamese cuisine, one
                    dish at a time.
                  </p>
                  <p>
                    Chinh, Huy and the team at Elevation Café proudly introduce homemade
                    Vietnamese specialties to Motueka, including comforting Pho (beef or
                    chicken noodle soup), crispy spring rolls, Bun Cha Ha Noi
                    (Hanoi-style grilled pork noodle bowl), Banh Xeo — the famous savoury
                    Vietnamese pancake, and more. Each dish is crafted with care, fresh
                    ingredients, and the same passion that has guided Huy from his family
                    kitchen in Vietnam to Elevation Café today.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});

