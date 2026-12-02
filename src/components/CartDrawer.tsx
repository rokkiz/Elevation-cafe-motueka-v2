import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { CartItem } from '../types/menu';
import { formatNZD } from '../utils/format';
import {
  EASE_EDITORIAL,
  MODAL_BACKDROP_TRANSITION,
  MODAL_PANEL_ANIMATE,
  MODAL_PANEL_EXIT,
  MODAL_PANEL_INITIAL,
} from '../utils/motion';
import { CircularDishImage } from './CircularDishImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = React.memo(({
  open,
  items,
  onClose,
  onUpdateQty,
  onClearCart,
}) => {
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOrderConfirmed(false);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const total = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    setOrderConfirmed(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Your order"
        >
          {/* Solid Dimmed Backdrop — zero full-screen blur cost */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MODAL_BACKDROP_TRANSITION}
            onClick={handleClose}
            className="absolute inset-0 bg-black/70"
          />

          {/* Centered Order Modal Card */}
          <motion.div
            initial={MODAL_PANEL_INITIAL}
            animate={MODAL_PANEL_ANIMATE}
            exit={MODAL_PANEL_EXIT}
            className="relative z-10 w-full max-w-lg max-h-[88vh] bg-panel border border-ink/12 rounded-3xl flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-ink/10 flex items-center justify-between">
              <h2 className="font-serif text-2xl font-medium text-ink">
                Your order
              </h2>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close order modal"
                className="w-9 h-9 rounded-full bg-ink/5 hover:bg-ink/15 border border-ink/10 flex items-center justify-center text-ink transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait" initial={false}>
                {orderConfirmed ? (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_EDITORIAL } }}
                    exit={{ opacity: 0, y: -8, transition: { duration: 0.12 } }}
                    className="py-8 text-center"
                  >
                    <div className="mx-auto mb-5 px-5 py-3.5 rounded-2xl bg-brass/12 border border-brass/35 inline-flex items-center gap-2.5 text-sm font-medium text-ink">
                      <CheckCircle2 className="w-5 h-5 text-brass shrink-0" />
                      <span>Pickup order confirmed.</span>
                    </div>

                    <p className="text-sm text-muted max-w-sm mx-auto leading-relaxed">
                      Thank you for ordering with Elevation Café. Your order will
                      be prepared fresh for pickup at 218 High Street, Motueka.
                    </p>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-7 px-6 py-3 rounded-full glass-card hover:border-ink/25 text-xs font-semibold uppercase tracking-widest text-ink"
                    >
                      Continue browsing
                    </button>
                  </motion.div>
                ) : items.length === 0 ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 flex flex-col items-center text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-ink/[0.04] border border-ink/10 flex items-center justify-center text-muted mb-4">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <p className="font-serif text-lg text-ink">
                      Your order is empty
                    </p>
                    <p className="mt-1.5 text-xs text-muted max-w-[240px]">
                      Select any Vietnamese speciality or all-day dish to start
                      building your pickup order.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="items"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3.5"
                  >
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.div
                          key={item.cartKey}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0, x: 16 }}
                          transition={{ duration: 0.14, ease: EASE_EDITORIAL }}
                          className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-ink/[0.03] border border-ink/[0.08]"
                        >
                          {/* Circular Thumbnail */}
                          {item.dish.image ? (
                            <div className="shrink-0 w-12 h-12">
                              <CircularDishImage
                                src={item.dish.image}
                                alt={item.dish.name}
                                transparentCutout={item.dish.transparentCutout}
                                imageScale={item.dish.imageScale}
                                className="w-full h-full"
                              />
                            </div>
                          ) : (
                            <div className="shrink-0 w-12 h-12 rounded-full bg-panel border border-ink/10 flex items-center justify-center text-brass">
                              <UtensilsCrossed className="w-4 h-4" />
                            </div>
                          )}

                          {/* Details */}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-display font-semibold text-sm text-ink truncate">
                              {item.dish.name}
                            </h4>
                            <div className="text-[11px] text-muted space-y-0.5 mt-0.5">
                              {item.variant && <p>{item.variant.label}</p>}
                              {item.choice && <p>{item.choice}</p>}
                              {item.includeUpgrade && item.dish.upgrade && (
                                <p className="text-brass">
                                  + {item.dish.upgrade.label}
                                </p>
                              )}
                              {item.addOns.length > 0 && (
                                <p className="text-brass truncate">
                                  + {item.addOns.map((a) => a.name).join(', ')}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Quantity Stepper & Price */}
                          <div className="flex flex-col items-end gap-1.5 shrink-0">
                            <span className="font-serif text-sm font-semibold text-ink tabular-nums">
                              {formatNZD(item.unitPrice * item.quantity)}
                            </span>
                            <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-ink/[0.05] border border-ink/10">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.cartKey, -1)}
                                aria-label="Decrease quantity"
                                className="w-5 h-5 rounded-full hover:bg-ink/10 flex items-center justify-center"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-semibold tabular-nums w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.cartKey, 1)}
                                aria-label="Increase quantity"
                                className="w-5 h-5 rounded-full hover:bg-ink/10 flex items-center justify-center"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {!orderConfirmed && items.length > 0 && (
              <div className="px-6 py-5 border-t border-ink/10 bg-canvas/85">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-muted">Total</span>
                  <span className="font-serif text-2xl font-semibold text-ink tabular-nums">
                    {formatNZD(total)}
                  </span>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-muted mb-4">
                  <MapPin className="w-3.5 h-3.5 text-brass" />
                  <span>Pickup at 218 High Street, Motueka</span>
                </p>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="w-full py-3.5 px-5 rounded-full bg-[#9E1F1E] hover:bg-[#B82927] text-sm font-semibold text-[#F7F5F0] shadow-[0_0_28px_rgba(158,31,30,0.4)] transition-colors duration-200 inline-flex items-center justify-center gap-1.5"
                >
                  <span>Place pickup order</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});

