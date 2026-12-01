import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroOrbitalWheel } from './components/HeroOrbitalWheel';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { ReservationsSection } from './components/ReservationsSection';
import { Footer } from './components/Footer';
import { DishDetailsModal } from './components/DishDetailsModal';
import { CartDrawer } from './components/CartDrawer';
import { AboutUsModal } from './components/AboutUsModal';
import { OurVenueModal } from './components/OurVenueModal';
import { AddOnItem, CartItem, DishVariant, MenuItem } from './types/menu';

export const App: React.FC = () => {
  const [modalDish, setModalDish] = useState<MenuItem | null>(null);
  const [modalInitialVariant, setModalInitialVariant] = useState<
    DishVariant | undefined
  >(undefined);
  const [cartOpen, setCartOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [venueOpen, setVenueOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3000);
  };

  const addToCart = (payload: {
    dish: MenuItem;
    variant?: DishVariant;
    choice?: string;
    includeUpgrade?: boolean;
    addOns: AddOnItem[];
    quantity: number;
  }) => {
    const { dish, variant, choice, includeUpgrade, addOns, quantity } = payload;
    const basePrice = variant ? variant.price : dish.price ?? 0;
    const upgradePrice = includeUpgrade && dish.upgrade ? dish.upgrade.price : 0;
    const addOnsPrice = addOns.reduce((s, a) => s + a.price, 0);
    const unitPrice = basePrice + upgradePrice + addOnsPrice;

    const addOnKey = addOns
      .map((a) => a.id)
      .sort()
      .join(',');
    const cartKey = `${dish.id}|${variant?.label ?? ''}|${choice ?? ''}|${
      includeUpgrade ? 'upg' : ''
    }|${addOnKey}`;

    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          dish,
          variant,
          choice,
          includeUpgrade,
          addOns,
          quantity,
          unitPrice,
        },
      ];
    });

    showToast(`${dish.name} added to your order`);
  };

  const handleQuickAdd = (dish: MenuItem, variant?: DishVariant) => {
    addToCart({
      dish,
      variant: variant ?? dish.variants?.[0],
      addOns: [],
      quantity: 1,
    });
  };

  const handleQuickAddExtra = (addOn: AddOnItem) => {
    const syntheticDish: MenuItem = {
      id: addOn.id,
      name: addOn.name,
      category: 'sharing-plates',
      price: addOn.price,
    };
    addToCart({
      dish: syntheticDish,
      addOns: [],
      quantity: 1,
    });
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-base text-ink">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAbout={() => setAboutOpen(true)}
        onOpenVenue={() => setVenueOpen(true)}
      />

      <main>
        <HeroOrbitalWheel
          onSelectDishDetails={(dish, initialVariant) => {
            setModalDish(dish);
            setModalInitialVariant(initialVariant);
          }}
          onQuickAdd={handleQuickAdd}
        />

        <StorySection />

        <MenuSection
          onOpenDetails={(dish, initialVariant) => {
            setModalDish(dish);
            setModalInitialVariant(initialVariant);
          }}
          onQuickAdd={handleQuickAdd}
          onQuickAddExtra={handleQuickAddExtra}
        />

        <ReservationsSection />
      </main>

      <Footer />

      <DishDetailsModal
        dish={modalDish}
        initialVariant={modalInitialVariant}
        onClose={() => setModalDish(null)}
        onAddToCart={addToCart}
      />

      <AboutUsModal open={aboutOpen} onClose={() => setAboutOpen(false)} />

      <OurVenueModal open={venueOpen} onClose={() => setVenueOpen(false)} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Bottom-Right Dark Toast Notification (Auto-dismisses after 3s) */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl glass-card border-ink/15 shadow-[0_16px_40px_rgba(0,0,0,0.75)] flex items-center gap-3 text-xs sm:text-sm text-ink max-w-sm"
          >
            <span className="w-5 h-5 rounded-full bg-[#9E1F1E] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 text-white" />
            </span>
            <span className="truncate">{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
