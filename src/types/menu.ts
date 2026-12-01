export type DietaryTag = 'GF' | 'DF' | 'GF Available' | 'GF & DF Available' | 'Vegan';

export type MenuCategoryId =
  | 'vietnamese'
  | 'most-loved'
  | 'burgers-toasties'
  | 'fresh-from-sea'
  | 'fresh-salads'
  | 'pizzas'
  | 'sharing-plates'
  | 'kids-menu';

export interface DishVariant {
  label: string;
  price: number;
}

export type GarnishVisualType =
  | 'star-anise'
  | 'lime-wedge'
  | 'basil-leaf'
  | 'chili-slice'
  | 'mint-leaf'
  | 'carrot-curl'
  | 'chili-droplet'
  | 'coriander'
  | 'perilla-leaf'
  | 'garlic'
  | 'lettuce'
  | 'bean-sprouts'
  | 'scallion'
  | 'crispy-shallot'
  | 'sesame'
  | 'cucumber'
  | 'microgreens'
  | 'lemongrass'
  | 'peanuts'
  | 'pickled-daikon';

export interface FloatingGarnish {
  id: string;
  label: string;
  type: GarnishVisualType;
  /** Position in percentage relative to hero dish stage */
  x: number;
  y: number;
  rotate: number;
  scale: number;
  delay: number;
  floatAmp: number;
  floatDuration: number;
}

export interface MenuItem {
  id: string;
  name: string;
  vietnameseTitle?: string;
  category: MenuCategoryId;
  price?: number;
  variants?: DishVariant[];
  description?: string;
  ingredients?: string[];
  note?: string;
  dietary?: DietaryTag[];
  image?: string;
  transparentCutout?: boolean;
  imageScale?: number;
  isHeroFeatured?: boolean;
  garnishes?: FloatingGarnish[];
  optionsNote?: string;
  /** Optional choices that don't change price (e.g., Bacon or Mushroom) */
  choices?: string[];
  /** Optional single upgrade (e.g., Scrambled eggs +$2) */
  upgrade?: {
    label: string;
    price: number;
  };
}

export interface AddOnItem {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartKey: string;
  dish: MenuItem;
  variant?: DishVariant;
  choice?: string;
  includeUpgrade?: boolean;
  addOns: AddOnItem[];
  quantity: number;
  unitPrice: number;
}
