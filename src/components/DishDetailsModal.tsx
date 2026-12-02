import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, UtensilsCrossed, X } from 'lucide-react';
import { MENU_ADD_ONS } from '../data/menuData';
import { AddOnItem, DishVariant, MenuItem } from '../types/menu';
import { formatNZD } from '../utils/format';
import {
  MODAL_BACKDROP_TRANSITION,
  MODAL_PANEL_ANIMATE,
  MODAL_PANEL_EXIT,
  MODAL_PANEL_INITIAL,
} from '../utils/motion';
import { CircularDishImage } from './CircularDishImage';

interface DishDetailsModalProps {
  dish: MenuItem | null;
  initialVariant?: DishVariant;
  onClose: () => void;
  onAddToCart: (payload: {
    dish: MenuItem;
    variant?: DishVariant;
    choice?: string;
    includeUpgrade?: boolean;
    addOns: AddOnItem[];
    quantity: number;
  }) => void;
}

interface DishDetailsContentProps {
  dish: MenuItem;
  initialVariant?: DishVariant;
  onClose: () => void;
  onAddToCart: DishDetailsModalProps['onAddToCart'];
}

const DishDetailsContent: React.FC<DishDetailsContentProps> = ({
  dish,
  initialVariant,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<DishVariant | undefined>(
    () => initialVariant ?? dish.variants?.[0]
  );
  const [selectedChoice, setSelectedChoice] = useState<string | undefined>(
    () => dish.choices?.[0]
  );
  const [includeUpgrade, setIncludeUpgrade] = useState(false);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedAddOns = MENU_ADD_ONS.filter((a) =>
    selectedAddOnIds.includes(a.id)
  );
  const basePrice = selectedVariant
    ? selectedVariant.price
    : dish.price ?? 0;
  const upgradePrice =
    includeUpgrade && dish.upgrade ? dish.upgrade.price : 0;
  const addOnsPrice = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = basePrice + upgradePrice + addOnsPrice;
  const lineTotal = unitPrice * quantity;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12">
      {/* Left Column: Top-Down Dish Image */}
      <div className="md:col-span-5 p-6 sm:p-8 flex flex-col items-center justify-center bg-gradient-to-b md:bg-gradient-to-r from-panel/90 to-transparent border-b md:border-b-0 md:border-r border-ink/[0.08]">
        {dish.image ? (
          <div className="w-48 h-48 sm:w-56 sm:h-56">
            <CircularDishImage
              src={dish.image}
              alt={dish.name}
              priority
              transparentCutout={dish.transparentCutout}
              imageScale={dish.imageScale}
              className="w-full h-full"
            />
          </div>
        ) : (
          <div className="w-40 h-40 rounded-full border border-ink/10 bg-canvas/80 flex flex-col items-center justify-center text-center p-6 shadow-dish">
            <UtensilsCrossed className="w-7 h-7 text-brass mb-2" />
            <span className="font-serif text-sm text-ink/85 leading-snug">
              Elevation Kitchen
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted mt-1">
              Prepared to Order
            </span>
          </div>
        )}

        {dish.ingredients && dish.ingredients.length > 0 && (
          <div className="mt-6 flex flex-wrap justify-center gap-1.5">
            {dish.ingredients.map((ing) => (
              <span
                key={ing}
                className="px-2.5 py-0.5 rounded-full text-[10px] font-medium text-muted bg-ink/[0.04] border border-ink/10"
              >
                {ing}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Right Column: Title, Dietary, Variants, Add-Ons & CTA */}
      <div className="md:col-span-7 p-6 sm:p-8">
        {dish.dietary && dish.dietary.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {dish.dietary.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase text-brass border border-brass/45 bg-brass/10"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h3
          id="dish-modal-title"
          className="font-serif text-2xl sm:text-3xl font-medium text-ink pr-8"
        >
          {dish.name}
        </h3>

        {dish.description && (
          <p className="mt-2.5 text-sm text-muted leading-relaxed">
            {dish.description}
          </p>
        )}

        {/* Variant Selector */}
        {dish.variants && dish.variants.length > 0 && (
          <div className="mt-5 pt-4 border-t border-ink/10">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brass mb-2.5">
              Choose Option
            </p>
            <div className="flex flex-wrap gap-2">
              {dish.variants.map((variant) => {
                const active = selectedVariant?.label === variant.label;
                return (
                  <button
                    key={variant.label}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-[#9E1F1E] text-[#F7F5F0] border border-[#B82927]'
                        : 'bg-ink/[0.04] text-muted hover:text-ink border border-ink/10'
                    }`}
                  >
                    {variant.label} {formatNZD(variant.price)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Preparation Choices */}
        {dish.choices && dish.choices.length > 0 && (
          <div className="mt-5 pt-4 border-t border-ink/10">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brass mb-2.5">
              Preparation
            </p>
            <div className="flex flex-wrap gap-2">
              {dish.choices.map((choice) => {
                const active = selectedChoice === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setSelectedChoice(choice)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-[#9E1F1E] text-[#F7F5F0] border border-[#B82927]'
                        : 'bg-ink/[0.04] text-muted hover:text-ink border border-ink/10'
                    }`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Optional Upgrade */}
        {dish.upgrade && (
          <div className="mt-4">
            <label className="flex items-center justify-between p-3 rounded-xl bg-ink/[0.03] border border-ink/10 hover:border-brass/40 cursor-pointer transition-colors duration-150">
              <div className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={includeUpgrade}
                  onChange={(e) => setIncludeUpgrade(e.target.checked)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center border transition-colors duration-150 ${
                    includeUpgrade
                      ? 'bg-[#9E1F1E] border-[#9E1F1E] text-white'
                      : 'border-ink/25'
                  }`}
                >
                  {includeUpgrade && <Check className="w-3 h-3" />}
                </span>
                <span className="text-xs sm:text-sm text-ink">
                  {dish.upgrade.label}
                </span>
              </div>
              <span className="text-xs font-serif text-brass">
                +{formatNZD(dish.upgrade.price)}
              </span>
            </label>
          </div>
        )}

        {/* Optional Add-Ons Checkboxes */}
        <div className="mt-5 pt-4 border-t border-ink/10">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-brass mb-2.5">
            Add-Ons
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {MENU_ADD_ONS.map((addon) => {
              const checked = selectedAddOnIds.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border cursor-pointer transition-colors duration-150 ${
                    checked
                      ? 'bg-[#9E1F1E]/15 border-[#9E1F1E]/60'
                      : 'bg-ink/[0.03] border-ink/10 hover:border-ink/25'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAddOn(addon.id)}
                      className="sr-only"
                    />
                    <span
                      className={`w-4 h-4 rounded shrink-0 flex items-center justify-center border transition-colors duration-150 ${
                        checked
                          ? 'bg-[#9E1F1E] border-[#9E1F1E] text-white'
                          : 'border-ink/25'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" />}
                    </span>
                    <span className="text-xs text-ink truncate">
                      {addon.name}
                    </span>
                  </div>
                  <span className="text-xs font-serif text-brass shrink-0 ml-1.5">
                    +{formatNZD(addon.price)}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Quantity & Dynamic Add to Order Button */}
        <div className="mt-6 pt-4 border-t border-ink/10 flex items-center gap-3">
          <div className="inline-flex items-center gap-3 px-3 py-2 rounded-full bg-ink/[0.04] border border-ink/10">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-6 h-6 rounded-full hover:bg-ink/10 flex items-center justify-center"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-xs font-semibold tabular-nums w-4 text-center">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-6 h-6 rounded-full hover:bg-ink/10 flex items-center justify-center"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart({
                dish,
                variant: selectedVariant,
                choice: selectedChoice,
                includeUpgrade,
                addOns: selectedAddOns,
                quantity,
              });
              onClose();
            }}
            className="flex-1 py-3 px-5 rounded-full bg-[#9E1F1E] hover:bg-[#B82927] text-[#F7F5F0] text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-150 shadow-[0_0_24px_rgba(158,31,30,0.4)]"
          >
            Add to order {formatNZD(lineTotal)}
          </button>
        </div>
      </div>
    </div>
  );
};

export const DishDetailsModal: React.FC<DishDetailsModalProps> = React.memo(({
  dish,
  initialVariant,
  onClose,
  onAddToCart,
}) => {
  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          {/* Solid Dimmed Backdrop — zero full-screen blur cost */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MODAL_BACKDROP_TRANSITION}
            onClick={onClose}
            className="absolute inset-0 bg-black/70"
          />

          {/* Centered Two-Column Modal Card */}
          <motion.div
            initial={MODAL_PANEL_INITIAL}
            animate={MODAL_PANEL_ANIMATE}
            exit={MODAL_PANEL_EXIT}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-panel border border-ink/12 rounded-3xl shadow-2xl"
          >
            {/* Circular × Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-ink/5 hover:bg-ink/15 border border-ink/10 text-ink flex items-center justify-center transition-colors duration-150"
            >
              <X className="w-4 h-4" />
            </button>

            <DishDetailsContent
              key={`${dish.id}-${initialVariant?.label ?? ''}`}
              dish={dish}
              initialVariant={initialVariant}
              onClose={onClose}
              onAddToCart={onAddToCart}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});
