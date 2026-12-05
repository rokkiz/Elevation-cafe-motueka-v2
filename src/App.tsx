import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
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
import { CoverFlowCarousel, CarouselItem } from '@/components/ui/3-d-coverflow-carousel';
import { ALL_DAY_MENU_ITEMS } from './data/menuData';

const SIGNATURE_CAROUSEL_SPECS = [
  { id: 'pho-noodle-soup', tag: '#VietnameseSignature', titleLine1: 'PHỞ', titleLine2: '– NOODLE SOUP' },
  { id: 'lemongrass-beef-rice-bowl', tag: '#WokAromatics', titleLine1: 'LEMONGRASS BEEF', titleLine2: '– RICE BOWL' },
  { id: 'stir-fried-rice', tag: '#HouseFavourite', titleLine1: 'STIR-FRIED RICE', titleLine2: '– WOK TOSSED' },
  { id: 'big-breakfast', tag: '#MostLoved', titleLine1: 'BIG BREAKFAST', titleLine2: '– ALL-DAY BRUNCH' },
  { id: 'kiwi-burger', tag: '#GourmetGrill', titleLine1: 'KIWI BURGER', titleLine2: '– WITH GOLDEN FRIES' },
  { id: 'fish-and-chips', tag: '#TasmanBay', titleLine1: 'FISH & CHIPS', titleLine2: '– FRESH FROM THE SEA' },
  { id: 'meat-lovers-pizza', tag: '#StoneBaked', titleLine1: 'MEAT LOVERS', titleLine2: '– ARTISAN PIZZA' },
] as const;

const dishById = new Map(ALL_DAY_MENU_ITEMS.map((d) => [d.id, d]));

const SIGNATURE_CAROUSEL_ITEMS: CarouselItem[] = SIGNATURE_CAROUSEL_SPECS.flatMap((spec) => {
  const dish = dishById.get(spec.id);
  if (!dish?.image) return [];
  return [
    {
      tag: spec.tag,
      titleLine1: spec.titleLine1,
      titleLine2: spec.titleLine2,
      desc: dish.description,
      img: dish.image,
      ctaText: 'View Dish',
      ctaUrl: '#menu',
    },
  ];
});

const carouselDishByTitle = new Map<string, MenuItem>(
  SIGNATURE_CAROUSEL_SPECS.flatMap((spec) => {
    const dish = dishById.get(spec.id);
    return dish ? [[spec.titleLine1, dish]] : [];
  })
);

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

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3000);
  }, []);

  const addToCart = useCallback(
    (payload: {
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
    },
    [showToast]
  );

  const handleQuickAdd = useCallback(
    (dish: MenuItem, variant?: DishVariant) => {
      addToCart({
        dish,
        variant: variant ?? dish.variants?.[0],
        addOns: [],
        quantity: 1,
      });
    },
    [addToCart]
  );

  const handleQuickAddExtra = useCallback(
    (addOn: AddOnItem) => {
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
    },
    [addToCart]
  );

  const handleUpdateQty = useCallback((cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => setCartItems([]), []);
  const handleOpenCart = useCallback(() => setCartOpen(true), []);
  const handleCloseCart = useCallback(() => setCartOpen(false), []);
  const handleOpenAbout = useCallback(() => setAboutOpen(true), []);
  const handleCloseAbout = useCallback(() => setAboutOpen(false), []);
  const handleOpenVenue = useCallback(() => setVenueOpen(true), []);
  const handleCloseVenue = useCallback(() => setVenueOpen(false), []);
  const handleOpenDishDetails = useCallback(
    (dish: MenuItem, initialVariant?: DishVariant) => {
      setModalDish(dish);
      setModalInitialVariant(initialVariant);
    },
    []
  );
  const handleCloseDishDetails = useCallback(() => setModalDish(null), []);

  const handleCarouselCtaClick = useCallback(
    (item: CarouselItem) => {
      const dish = carouselDishByTitle.get(item.titleLine1);
      if (dish) {
        handleOpenDishDetails(dish, dish.variants?.[0]);
      }
    },
    [handleOpenDishDetails]
  );

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={handleOpenCart}
        onOpenAbout={handleOpenAbout}
        onOpenVenue={handleOpenVenue}
      />

      <main>
        <HeroOrbitalWheel
          onSelectDishDetails={handleOpenDishDetails}
          onQuickAdd={handleQuickAdd}
        />

        <StorySection />

        <CoverFlowCarousel
          items={SIGNATURE_CAROUSEL_ITEMS}
          sectionLabel="SIGNATURE BEST SELLERS"
          onCtaClick={handleCarouselCtaClick}
        />

        <MenuSection
          onOpenDetails={handleOpenDishDetails}
          onQuickAdd={handleQuickAdd}
          onQuickAddExtra={handleQuickAddExtra}
        />

        <ReservationsSection />
      </main>

      <Footer />

      <DishDetailsModal
        dish={modalDish}
        initialVariant={modalInitialVariant}
        onClose={handleCloseDishDetails}
        onAddToCart={addToCart}
      />

      <AboutUsModal open={aboutOpen} onClose={handleCloseAbout} />

      <OurVenueModal open={venueOpen} onClose={handleCloseVenue} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={handleCloseCart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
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
    </MotionConfig>
  );
};

export default App;

