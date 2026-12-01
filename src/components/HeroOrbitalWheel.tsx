import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Hand,
} from 'lucide-react';
import { HERO_VIETNAMESE_DISHES } from '../data/menuData';
import { DishVariant, MenuItem } from '../types/menu';
import { formatNZD } from '../utils/format';
import { CircularDishImage } from './CircularDishImage';

interface HeroOrbitalWheelProps {
  onSelectDishDetails: (dish: MenuItem, initialVariant?: DishVariant) => void;
  onQuickAdd: (dish: MenuItem, variant?: DishVariant) => void;
}

/**
 * Shortest signed circular offset in [-floor(n/2), +ceil(n/2)-1]
 */
function getSignedOffset(index: number, activeIndex: number, total: number): number {
  let diff = (index - activeIndex) % total;
  if (diff > total / 2) diff -= total;
  if (diff <= -total / 2) diff += total;
  return diff;
}

/**
 * True polar orbital geometry modeled on the reference turntable video:
 * - Pivot is centered below the active dish (off-screen toward bottom-right).
 * - Active dish (offset 0) sits at 12 o'clock (-90deg) of the giant orbital circle.
 * - Previous dish (offset -1) peeks from bottom-left (~-134deg) partially cropped at the bottom.
 * - Next dish (offset +1) peeks from bottom-right (~-46deg) partially cropped at the bottom-right.
 */
const ORBIT_RADIUS = 455; // px radius of the orbital path
const STEP_DEG = 46; // angular separation between adjacent dishes along the arc

export const HeroOrbitalWheel: React.FC<HeroOrbitalWheelProps> = ({
  onSelectDishDetails,
  onQuickAdd,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  // Live interactive drag angle offset so the entire wheel turns under the user's pointer!
  const dragAngleRaw = useMotionValue(0);
  const dragAngleSpring = useSpring(dragAngleRaw, {
    stiffness: 220,
    damping: 26,
  });

  const wheelLockRef = useRef(0);
  const total = HERO_VIETNAMESE_DISHES.length;
  const activeDish = HERO_VIETNAMESE_DISHES[activeIndex];

  const activeVariant: DishVariant | undefined = activeDish.variants
    ? activeDish.variants[selectedVariantIdx] ?? activeDish.variants[0]
    : undefined;

  const displayPrice = activeVariant
    ? activeVariant.price
    : activeDish.price ?? 0;

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === activeIndex) return;
      const forwardDist = (normalized - activeIndex + total) % total;
      const backwardDist = (activeIndex - normalized + total) % total;
      setDirection(forwardDist <= backwardDist ? 1 : -1);
      setActiveIndex(normalized);
      setSelectedVariantIdx(0);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
    setSelectedVariantIdx(0);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
    setSelectedVariantIdx(0);
  }, [total]);

  // Keyboard navigation (Left / Right)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev]);

  // Real-time pointer drag on the wheel
  const handlePan = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    // Map horizontal drag to gentle turntable angle preview (±16deg)
    const clamped = Math.max(-18, Math.min(18, info.offset.x * 0.11));
    dragAngleRaw.set(clamped);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    dragAngleRaw.set(0);
    const threshold = 42;
    if (info.offset.x < -threshold || info.velocity.x < -280) {
      handleNext();
    } else if (info.offset.x > threshold || info.velocity.x > 280) {
      handlePrev();
    }
  };

  // Horizontal trackpad / mouse wheel swipe
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 420) return;
    if (Math.abs(e.deltaX) > 20) {
      wheelLockRef.current = now;
      if (e.deltaX > 0) handleNext();
      else handlePrev();
    }
  };

  const paddedIndex = String(activeIndex + 1).padStart(2, '0');
  const paddedTotal = String(total).padStart(2, '0');

  return (
    <section
      id="hero"
      className="relative lg:min-h-screen flex flex-col justify-center overflow-hidden bg-base pt-20 pb-10 lg:pb-8"
    >
      {/* Subtle bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-base via-base/40 to-transparent z-30" />

      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-center">
          {/* LEFT COLUMN (45% -> 5 of 12 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start order-2 lg:order-1 z-30 bg-base lg:bg-transparent pt-2 lg:pt-0">
            {/* Eyebrow */}
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-brass mb-4">
              — VIETNAMESE SPECIALITIES • MOTUEKA
            </p>

            {/* Fixed min-height AnimatePresence block for zero layout shift */}
            <div className="min-h-[240px] sm:min-h-[256px] w-full flex flex-col justify-start">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeDish.id}
                  custom={direction}
                  initial={{ opacity: 0, y: direction * 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -direction * 16 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.06] tracking-tight text-ink">
                    {activeDish.name}
                  </h1>

                  {/* Dietary badges */}
                  {activeDish.dietary && activeDish.dietary.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {activeDish.dietary.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase text-brass border border-brass/45 bg-brass/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted max-w-md">
                    {activeDish.description}
                  </p>

                  {/* Outlined dark ingredient pills */}
                  {activeDish.ingredients && activeDish.ingredients.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeDish.ingredients.map((ingredient) => (
                        <span
                          key={ingredient}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium text-ink/80 bg-panel/85 border border-ink/12"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Variant Pills */}
            <div className="min-h-[42px] mt-2 flex flex-wrap items-center gap-2">
              {activeDish.variants && activeDish.variants.length > 0 && (
                <>
                  {activeDish.variants.map((variant, vIdx) => {
                    const isSelected = vIdx === selectedVariantIdx;
                    return (
                      <button
                        key={variant.label}
                        type="button"
                        onClick={() => setSelectedVariantIdx(vIdx)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-[#9E1F1E] text-[#F7F5F0] shadow-[0_0_20px_rgba(158,31,30,0.4)] border border-[#B82927]'
                            : 'bg-panel/80 text-muted hover:text-ink border border-ink/12 hover:border-ink/25'
                        }`}
                      >
                        {variant.label} {formatNZD(variant.price)}
                      </button>
                    );
                  })}
                </>
              )}
            </div>

            {/* CTA Row */}
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onQuickAdd(activeDish, activeVariant)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#9E1F1E] hover:bg-[#B82927] text-[#F7F5F0] text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-[0_0_32px_rgba(158,31,30,0.4)] hover:shadow-[0_0_40px_rgba(184,41,39,0.55)]"
              >
                <span>Add to order {formatNZD(displayPrice)}</span>
              </motion.button>

              <button
                type="button"
                onClick={() => onSelectDishDetails(activeDish, activeVariant)}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-muted hover:text-ink transition-colors group"
              >
                <span>Ingredients &amp; dietary</span>
                <ChevronRight className="w-4 h-4 text-brass transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Pagination Controls: ← 01 / 08 → */}
            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous dish"
                className="w-9 h-9 rounded-full bg-panel/90 border border-ink/15 hover:bg-[#9E1F1E] hover:border-[#9E1F1E] text-ink hover:text-[#F7F5F0] flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="font-mono text-xs tracking-[0.2em] tabular-nums flex items-center gap-1.5 min-w-[66px] justify-center">
                <span className="text-ink font-semibold">{paddedIndex}</span>
                <span className="text-muted/45">/</span>
                <span className="text-muted">{paddedTotal}</span>
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next dish"
                className="w-9 h-9 rounded-full bg-panel/90 border border-ink/15 hover:bg-[#9E1F1E] hover:border-[#9E1F1E] text-ink hover:text-[#F7F5F0] flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN (55% -> 7 of 12 cols) — TRUE POLAR ORBITAL WHEEL */}
          <motion.div
            onPan={handlePan}
            onPanEnd={handlePanEnd}
            onWheel={handleWheel}
            className="lg:col-span-7 relative h-[320px] sm:h-[440px] lg:h-[620px] -mx-4 sm:-mx-6 lg:mx-0 overflow-hidden lg:overflow-visible flex items-center justify-center order-1 lg:order-2 select-none cursor-grab active:cursor-grabbing touch-pan-y"
          >
            {/* Mobile-only bottom fade so the walnut turntable transitions cleanly into the text section below */}
            <div className="pointer-events-none lg:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-base via-base/80 to-transparent z-30" />

            {/* Interactive orbital stage that tilts live while dragging */}
            <motion.div
              style={{
                rotate: dragAngleSpring,
                transformOrigin: `50% calc(50% + ${ORBIT_RADIUS}px)`,
              }}
              className="relative w-[240px] h-[240px] sm:w-[340px] sm:h-[340px] lg:w-[410px] lg:h-[410px] -translate-y-2 lg:-translate-y-8 lg:translate-x-8"
            >
              {/* GIANT CIRCULAR DARK WALNUT WOODEN TURNTABLE
                  Mathematically locked to the exact orbital pivot (50%, 50% + ORBIT_RADIUS)
                  so all 3 visible bowls always rest directly on the wooden table at every viewport width! */}
              <div
                aria-hidden="true"
                style={{
                  left: '50%',
                  top: `calc(50% + ${ORBIT_RADIUS}px)`,
                  width: `${(ORBIT_RADIUS + 180) * 2 * 0.88}px`,
                  height: `${(ORBIT_RADIUS + 180) * 2 * 0.88}px`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="pointer-events-none absolute rounded-full z-0"
              >
                {/* Table surface taken from the Elevation Cafe Motueka reference site */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "url('./images/table-walnut.png') center / contain no-repeat",
                    filter:
                      'saturate(.82) brightness(.94) drop-shadow(0 7px 3px #38271918) drop-shadow(0 17px 25px #3e35261a)',
                  }}
                />
              </div>

              {/* All 8 Circular Bowls/Plates positioned on the true circular orbital arc */}
              {HERO_VIETNAMESE_DISHES.map((dish, idx) => {
                const rel = getSignedOffset(idx, activeIndex, total);
                const isActive = rel === 0;
                const isPrev = rel === -1;
                const isNext = rel === 1;
                const isVisible = isActive || isPrev || isNext;

                // Polar coordinates on the giant circle of radius ORBIT_RADIUS
                // centered directly below the active bowl at (0, +ORBIT_RADIUS):
                // angle 0 => (0, 0) (upper-center focal spot)
                // angle -STEP_DEG => bottom-left peek
                // angle +STEP_DEG => bottom-right peek
                const angleRad = (rel * STEP_DEG * Math.PI) / 180;
                const x = Math.sin(angleRad) * ORBIT_RADIUS;
                const y = (1 - Math.cos(angleRad)) * ORBIT_RADIUS * 1.45;

                // Scale, opacity, and gentle ±35deg self-rotation on the wooden table
                const scale = isActive ? 1 : isVisible ? 0.72 : 0.52;
                const opacity = isActive ? 1 : isVisible ? 0.55 : 0;
                const rotate = rel * 35;
                const zIndex = isActive ? 20 : isVisible ? 12 : 1;

                return (
                  <motion.div
                    key={dish.id}
                    initial={false}
                    animate={{
                      x,
                      y,
                      scale,
                      opacity,
                      rotate,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 180,
                      damping: 24,
                      mass: 0.9,
                    }}
                    style={{ zIndex }}
                    onClick={() => {
                      if (isActive) {
                        onSelectDishDetails(activeDish, activeVariant);
                      } else if (isVisible) {
                        goToIndex(idx);
                      }
                    }}
                    className={`absolute inset-0 will-change-transform ${
                      isVisible ? 'cursor-pointer' : 'pointer-events-none'
                    }`}
                  >
                    <CircularDishImage
                      src={dish.image ?? ''}
                      alt={dish.name}
                      priority={isVisible}
                      transparentCutout={dish.transparentCutout}
                      imageScale={dish.imageScale}
                      className={`w-full h-full transition-[filter] duration-300 ${
                        isActive
                          ? 'brightness-100'
                          : 'brightness-[0.72] hover:brightness-95'
                      }`}
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom-left subtle micro-hint */}
      <div className="relative lg:absolute bottom-5 left-4 sm:left-6 lg:left-8 z-30 flex items-center gap-2 text-[11px] tracking-[0.14em] text-muted/75 mt-4 lg:mt-0">
        <Hand className="w-3.5 h-3.5 text-brass/85" />
        <span>Drag to browse</span>
      </div>
    </section>
  );
};

