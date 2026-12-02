import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import {
  ALL_DAY_MENU_ITEMS,
  MENU_ADD_ONS,
  MENU_CATEGORIES,
} from '../data/menuData';
import { AddOnItem, DishVariant, MenuCategoryId, MenuItem } from '../types/menu';
import { formatNZD, getDishPriceDisplay } from '../utils/format';
import { EASE_EDITORIAL, SPRING_SNAPPY, VIEWPORT_ONCE } from '../utils/motion';
import { CircularDishImage } from './CircularDishImage';

interface MenuSectionProps {
  onOpenDetails: (dish: MenuItem, initialVariant?: DishVariant) => void;
  onQuickAdd: (dish: MenuItem, variant?: DishVariant) => void;
  onQuickAddExtra: (addOn: AddOnItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = React.memo(({
  onOpenDetails,
  onQuickAddExtra,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>('vietnamese');

  const categoryItems = useMemo(
    () => ALL_DAY_MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="menu"
      className="relative py-20 lg:py-28 bg-canvas border-t border-ink/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row: Left serif heading, right muted helper */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-9"
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-ink">
            The full menu
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            Select any dish to customise or add to your order.
          </p>
        </motion.div>

        {/* Horizontal Scrollable Pill Tabs with Animated layoutId Burgundy Indicator */}
        <div className="mb-10">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative shrink-0 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#F7F5F0]'
                      : 'text-muted hover:text-ink bg-ink/[0.03] border border-ink/[0.08]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuCategoryPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-[#9E1F1E] shadow-[0_0_22px_rgba(158,31,30,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-Column Responsive Grid */}
        <div className="min-h-[340px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.22, ease: EASE_EDITORIAL },
              }}
              exit={{
                opacity: 0,
                y: -6,
                transition: { duration: 0.12, ease: 'easeOut' },
              }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4"
            >
              {categoryItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenDetails(item, item.variants?.[0])}
                  className="group w-full text-left surface-card rounded-2xl p-4 sm:p-5 hover:border-brass/40 transition-colors duration-200 flex items-center gap-4 focus:outline-none focus:border-brass"
                >
                  {/* Circular thumbnail for Vietnamese Specialities */}
                  {item.image && (
                    <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20">
                      <CircularDishImage
                        src={item.image}
                        alt={item.name}
                        transparentCutout={item.transparentCutout}
                        imageScale={item.imageScale}
                        className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}

                  {/* Editorial Typography Row */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <h3 className="font-display font-semibold text-sm sm:text-base text-ink group-hover:text-brass transition-colors">
                          {item.name}
                        </h3>
                        {item.dietary &&
                          item.dietary.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase text-brass border border-brass/40 bg-brass/10"
                            >
                              {tag}
                            </span>
                          ))}
                      </div>

                      <span className="shrink-0 font-serif text-base sm:text-lg font-semibold text-ink tabular-nums">
                        {getDishPriceDisplay(item.price, item.variants)}
                      </span>
                    </div>

                    {item.variants && item.variants.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {item.variants.map((v) => (
                          <span
                            key={v.label}
                            className="text-[11px] text-muted bg-ink/[0.04] px-2 py-0.5 rounded-full border border-ink/[0.07]"
                          >
                            {v.label} {formatNZD(v.price)}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.description && (
                      <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    )}

                    {item.note && (
                      <p className="mt-1 text-[11px] italic text-brass">
                        {item.note}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Compact Add-Ons Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="mt-12 pt-8 border-t border-ink/10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h3 className="font-serif text-xl text-ink">Add-Ons</h3>
            <span className="text-xs text-muted">
              Click + to add directly to your order
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {MENU_ADD_ONS.map((addon) => (
              <button
                key={addon.id}
                type="button"
                onClick={() => onQuickAddExtra(addon)}
                className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-ink/[0.03] hover:bg-[#9E1F1E]/15 border border-ink/[0.08] hover:border-[#9E1F1E]/50 transition-colors duration-200 text-left"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-ink truncate">
                    {addon.name}
                  </p>
                  <p className="text-xs font-serif text-brass tabular-nums">
                    {formatNZD(addon.price)}
                  </p>
                </div>
                <span className="shrink-0 w-7 h-7 rounded-full bg-ink/[0.06] group-hover:bg-[#9E1F1E] text-ink group-hover:text-[#F7F5F0] flex items-center justify-center transition-colors">
                  <Plus className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
});


