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
import { EASE_EDITORIAL, SPRING_TURNTABLE } from '../utils/motion';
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
 * True polar orbital turntable geometry:
 * - Pivot is centered below the active dish at (50%, 50% + ORBIT_RADIUS_REM).
 * - All 8 dishes are placed evenly at 45deg increments (360 / 8) around the orbital ring.
 * - Rotating the single orbital stage by (-virtualIndex * STEP_DEG) moves every dish
 *   along a mathematically true circular arc with unified drag + spring momentum.
 */
const ORBIT_RADIUS_REM = 28.5;
const STEP_DEG = 360 / HERO_VIETNAMESE_DISHES.length; // 45deg for 8 dishes

export const HeroOrbitalWheel: React.FC<HeroOrbitalWheelProps> = React.memo(({
  onSelectDishDetails,
  onQuickAdd,
}) => {
  // Unbounded cumulative step so rotation always takes the shortest arc without wrap-around jumps
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const total = HERO_VIETNAMESE_DISHES.length;
  const activeIndex = ((virtualIndex % total) + total) % total;
  const activeDish = HERO_VIETNAMESE_DISHES[activeIndex];

  // Single unified spring driving both drag preview and dish-to-dish rotation
  const targetAngle = useMotionValue(0);
  const wheelAngle = useSpring(targetAngle, {
    stiffness: 155,
    damping: 25,
    mass: 0.9,
  });

  const wheelLockRef = useRef(0);

  useEffect(() => {
    targetAngle.set(-virtualIndex * STEP_DEG);
  }, [virtualIndex, targetAngle]);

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
      const rel = getSignedOffset(normalized, activeIndex, total);
      setDirection(rel >= 0 ? 1 : -1);
      setVirtualIndex((prev) => prev + rel);
      setSelectedVariantIdx(0);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setVirtualIndex((prev) => prev + 1);
    setSelectedVariantIdx(0);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setVirtualIndex((prev) => prev - 1);
    setSelectedVariantIdx(0);
  }, []);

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

  // Live pointer drag coupled directly into the turntable's rotation angle
  const handlePan = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const clampedDragDeg = Math.max(-32, Math.min(32, info.offset.x * 0.14));
    targetAngle.set(-virtualIndex * STEP_DEG + clampedDragDeg);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 40;
    if (info.offset.x < -threshold || info.velocity.x < -260) {
      handleNext();
    } else if (info.offset.x > threshold || info.velocity.x > 260) {
      handlePrev();
    } else {
      // Snap back smoothly to current dish
      targetAngle.set(-virtualIndex * STEP_DEG);
    }
  };

  // Horizontal trackpad / mouse wheel swipe
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 380) return;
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
      className="relative lg:min-h-[min(100vh,58rem)] flex flex-col justify-center overflow-hidden bg-canvas pt-20 pb-10 lg:pb-8"
    >
      {/* Subtle bottom fade into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-canvas via-canvas/40 to-transparent z-30" />

      <div className="relative z-20 site-container flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-4 items-center">
          {/* LEFT COLUMN (45% -> 5 of 12 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start order-2 lg:order-1 z-30 bg-canvas lg:bg-transparent pt-2 lg:pt-0">
            {/* Eyebrow */}
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-brass mb-4">
              — VIETNAMESE SPECIALITIES • MOTUEKA
            </p>

            {/* Overlapping crossfade block so rapid dish changes never lag behind the wheel */}
            <div className="relative min-h-[240px] sm:min-h-[256px] w-full flex flex-col justify-start">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                  key={activeDish.id}
                  custom={direction}
                  initial={{ opacity: 0, y: direction * 14 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.28, ease: EASE_EDITORIAL },
                  }}
                  exit={{
                    opacity: 0,
                    y: -direction * 10,
                    transition: { duration: 0.14, ease: 'easeOut' },
                  }}
                  className="w-full"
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
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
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
                transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
                onClick={() => onQuickAdd(activeDish, activeVariant)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#9E1F1E] hover:bg-[#B82927] text-[#F7F5F0] text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-200 shadow-[0_0_32px_rgba(158,31,30,0.4)] hover:shadow-[0_0_40px_rgba(184,41,39,0.55)]"
              >
                <span>Add to order {formatNZD(displayPrice)}</span>
              </motion.button>

              <button
                type="button"
                onClick={() => onSelectDishDetails(activeDish, activeVariant)}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-muted hover:text-ink transition-colors group"
              >
                <span>Ingredients &amp; dietary</span>
                <ChevronRight className="w-4 h-4 text-brass transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Pagination Controls: ← 01 / 08 → */}
            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous dish"
                className="w-9 h-9 rounded-full bg-panel/90 border border-ink/15 hover:bg-[#9E1F1E] hover:border-[#9E1F1E] text-ink hover:text-[#F7F5F0] flex items-center justify-center transition-colors duration-200"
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
                className="w-9 h-9 rounded-full bg-panel/90 border border-ink/15 hover:bg-[#9E1F1E] hover:border-[#9E1F1E] text-ink hover:text-[#F7F5F0] flex items-center justify-center transition-colors duration-200"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN (55% -> 7 of 12 cols) — TRUE POLAR ORBITAL TURNTABLE */}
          <motion.div
            onPan={handlePan}
            onPanEnd={handlePanEnd}
            onWheel={handleWheel}
            className="lg:col-span-7 relative h-[20rem] sm:h-[27.5rem] lg:h-[38.75rem] -mx-4 sm:-mx-6 lg:mx-0 overflow-hidden lg:overflow-visible flex items-center justify-center order-1 lg:order-2 select-none cursor-grab active:cursor-grabbing touch-pan-y"
          >
            {/* Mobile-only bottom fade so the walnut turntable transitions cleanly into the text section below */}
            <div className="pointer-events-none lg:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-canvas via-canvas/80 to-transparent z-30" />

            {/* Single GPU-composited orbital stage rotating smoothly around the pivot */}
            <motion.div
              style={{
                rotate: wheelAngle,
                transformOrigin: `50% calc(50% + ${ORBIT_RADIUS_REM}rem)`,
              }}
              className="relative w-[15rem] h-[15rem] sm:w-[21.25rem] sm:h-[21.25rem] lg:w-[25.75rem] lg:h-[25.75rem] -translate-y-2 lg:-translate-y-8 lg:translate-x-8 will-change-transform"
            >
              {/* GIANT CIRCULAR DARK WALNUT WOODEN TURNTABLE
                  Uses cached box-shadow instead of expensive per-frame CSS filter drop-shadows */}
              <div
                aria-hidden="true"
                style={{
                  left: '50%',
                  top: `calc(50% + ${ORBIT_RADIUS_REM}rem)`,
                  width: `${(ORBIT_RADIUS_REM + 11.25) * 2 * 0.88}rem`,
                  height: `${(ORBIT_RADIUS_REM + 11.25) * 2 * 0.88}rem`,
                  transform: 'translate(-50%, -50%)',
                  boxShadow:
                    '0 18px 40px rgba(38, 28, 18, 0.22), 0 6px 14px rgba(38, 28, 18, 0.14)',
                }}
                className="pointer-events-none absolute rounded-full z-0"
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "url('./images/table-walnut.webp') center / contain no-repeat",
                  }}
                />
              </div>

              {/* All 8 Dishes positioned permanently at 45deg intervals on the circular arc */}
              {HERO_VIETNAMESE_DISHES.map((dish, idx) => {
                const rel = getSignedOffset(idx, activeIndex, total);
                const isActive = rel === 0;
                const isPrev = rel === -1;
                const isNext = rel === 1;
                const isVisible = isActive || isPrev || isNext;
                const slotDeg = idx * STEP_DEG;

                const scale = isActive ? 1 : isVisible ? 0.72 : 0.56;
                const opacity = isActive ? 1 : isVisible ? 0.62 : 0;
                const zIndex = isActive ? 20 : isVisible ? 12 : 1;

                return (
                  <div
                    key={dish.id}
                    style={{
                      transform: `rotate(${slotDeg}deg)`,
                      transformOrigin: `50% calc(50% + ${ORBIT_RADIUS_REM}rem)`,
                      zIndex,
                    }}
                    className={`absolute inset-0 ${
                      isVisible ? 'pointer-events-auto' : 'pointer-events-none'
                    }`}
                  >
                    <motion.div
                      initial={false}
                      animate={{ scale, opacity }}
                      transition={SPRING_TURNTABLE}
                      onClick={() => {
                        if (isActive) {
                          onSelectDishDetails(activeDish, activeVariant);
                        } else if (isVisible) {
                          goToIndex(idx);
                        }
                      }}
                      className={`w-full h-full ${
                        isVisible ? 'cursor-pointer will-change-transform' : 'pointer-events-none'
                      }`}
                    >
                      <CircularDishImage
                        src={dish.image ?? ''}
                        alt={dish.name}
                        priority
                        transparentCutout={dish.transparentCutout}
                        imageScale={dish.imageScale}
                        className="w-full h-full"
                      />
                    </motion.div>
                  </div>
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
});
