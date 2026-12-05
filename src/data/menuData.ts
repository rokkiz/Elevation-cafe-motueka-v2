import { AddOnItem, MenuCategoryId, MenuItem } from '../types/menu';

export const RESTAURANT_INFO = {
  name: 'Elevation Café',
  tagline: 'CAFE • RESTAURANT • BAR',
  address: '218 High Street, Motueka, New Zealand',
  phones: [
    { display: '(03) 528-6103', href: 'tel:+6435286103' },
    { display: '022 495 9008', href: 'tel:+64224959008' },
  ],
  email: 'elevationcafenz@gmail.com',
  hours: {
    daily: '8:00 AM – 4:00 PM',
    dailyLabel: '7 days a week',
    dinner: '5:00 PM – 9:00 PM',
    dinnerLabel: 'Dinner (Wed – Sat)',
    serving: 'Breakfasts, Brunches, Lunches, Snacks & Dinners',
  },
  parking: 'Free off-street parking behind the café for Elevation customers!',
  copyright: '© Elevation Café 2026',
};

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'vietnamese',
    label: 'Vietnamese Specialities',
    subtitle: 'Signature slow-simmered broths, charcoal-grilled aromatics & crisp herbs',
  },
  {
    id: 'most-loved',
    label: 'Most Loved',
    subtitle: 'Motueka all-day breakfast & brunch favourites',
  },
  {
    id: 'burgers-toasties',
    label: 'Burgers & Toasties',
    subtitle: 'Hearty gourmet builds served hot with golden fries',
  },
  {
    id: 'fresh-from-sea',
    label: 'Fresh From The Sea',
    subtitle: 'Tasman Bay coastal classics cooked to order',
  },
  {
    id: 'fresh-salads',
    label: 'Fresh Salads',
    subtitle: 'Vibrant seasonal greens & house-made dressings',
  },
  {
    id: 'pizzas',
    label: 'All-Type Pizzas',
    subtitle: 'Crisp stone-baked bases loaded with gourmet toppings',
  },
  {
    id: 'sharing-plates',
    label: 'Sharing Plates',
    subtitle: 'Crowd-pleasing bites made for the table',
  },
  {
    id: 'kids-menu',
    label: 'Kids Menu',
    subtitle: 'Wholesome favourites for our younger guests',
  },
];

export const HERO_VIETNAMESE_DISHES: MenuItem[] = [
  {
    id: 'pho-noodle-soup',
    name: 'Phở | Noodle Soup',
    vietnameseTitle: 'Phở',
    category: 'vietnamese',
    dietary: ['GF', 'DF'],
    variants: [
      { label: 'Chicken', price: 23 },
      { label: 'Beef', price: 25 },
    ],
    description:
      'Traditional slow-cooked broth with rice noodles, herbs & fresh garnishes.',
    ingredients: ['Slow-cooked broth', 'Rice noodles', 'Thai basil', 'Star anise', 'Fresh lime'],
    image: './images/dishes/pho.webp',
    imageScale: 1.3,
    isHeroFeatured: true,
    garnishes: [
      { id: 'pho-g1', label: 'Star Anise', type: 'star-anise', x: -12, y: 12, rotate: -18, scale: 1.05, delay: 0.08, floatAmp: 8, floatDuration: 4.8 },
      { id: 'pho-g2', label: 'Fresh Lime', type: 'lime-wedge', x: 96, y: 18, rotate: 24, scale: 1.1, delay: 0.16, floatAmp: 10, floatDuration: 5.4 },
      { id: 'pho-g3', label: 'Thai Basil', type: 'basil-leaf', x: -8, y: 78, rotate: -26, scale: 1.05, delay: 0.24, floatAmp: 9, floatDuration: 4.4 },
      { id: 'pho-g4', label: 'Red Chili', type: 'chili-slice', x: 92, y: 80, rotate: 35, scale: 1, delay: 0.3, floatAmp: 7, floatDuration: 5.1 },
    ],
  },
  {
    id: 'crispy-spring-rolls',
    name: 'Crispy Spring Rolls',
    vietnameseTitle: 'Nem Rán',
    category: 'vietnamese',
    dietary: ['GF', 'DF'],
    price: 10,
    description:
      'Golden crispy spring rolls filled with pork, vegetables, vermicelli & mushroom.',
    ingredients: ['Savoury pork', 'Wood-ear mushroom', 'Vermicelli', 'Fresh mint', 'Sweet chili'],
    image: './images/dishes/spring-rolls-clean.webp',
    transparentCutout: true,
    isHeroFeatured: true,
    garnishes: [
      { id: 'sr-g1', label: 'Fresh Mint', type: 'mint-leaf', x: -10, y: 16, rotate: -22, scale: 1.05, delay: 0.08, floatAmp: 8, floatDuration: 4.6 },
      { id: 'sr-g2', label: 'Carrot Curls', type: 'carrot-curl', x: 95, y: 20, rotate: 18, scale: 1.08, delay: 0.16, floatAmp: 9, floatDuration: 5.2 },
      { id: 'sr-g3', label: 'Sweet Chili', type: 'chili-droplet', x: -6, y: 80, rotate: -12, scale: 1, delay: 0.24, floatAmp: 7, floatDuration: 4.2 },
      { id: 'sr-g4', label: 'Coriander', type: 'coriander', x: 90, y: 78, rotate: 28, scale: 1.05, delay: 0.3, floatAmp: 10, floatDuration: 5.0 },
    ],
  },
  {
    id: 'bun-cha',
    name: 'Bún Chả | Bun Cha',
    vietnameseTitle: 'Bún Chả',
    category: 'vietnamese',
    dietary: ['GF', 'DF'],
    price: 26,
    description:
      'Grilled pork patties, crispy spring rolls, fresh herbs, rice noodles & fish sauce.',
    ingredients: ['Grilled pork', 'Crispy rolls', 'Rice vermicelli', 'Perilla herbs', 'Nước chấm'],
    image: './images/dishes/bun-cha-clean.webp',
    transparentCutout: true,
    isHeroFeatured: true,
    garnishes: [
      { id: 'bc-g1', label: 'Perilla Leaf', type: 'perilla-leaf', x: -11, y: 15, rotate: -20, scale: 1.08, delay: 0.08, floatAmp: 9, floatDuration: 4.9 },
      { id: 'bc-g2', label: 'Pickled Carrot', type: 'carrot-curl', x: 94, y: 16, rotate: 22, scale: 1.02, delay: 0.16, floatAmp: 8, floatDuration: 5.3 },
      { id: 'bc-g3', label: 'Minced Garlic', type: 'garlic', x: -7, y: 79, rotate: -15, scale: 1.04, delay: 0.24, floatAmp: 7, floatDuration: 4.5 },
      { id: 'bc-g4', label: "Bird's Eye Chili", type: 'chili-slice', x: 92, y: 82, rotate: 32, scale: 1.05, delay: 0.3, floatAmp: 9, floatDuration: 4.7 },
    ],
  },
  {
    id: 'banh-xeo',
    name: 'Bánh Xèo | VN Pancake',
    vietnameseTitle: 'Bánh Xèo',
    category: 'vietnamese',
    dietary: ['DF'],
    price: 26,
    description:
      'Vietnamese savoury crispy pancake with pork, prawn, herbs & house-made sauce.',
    ingredients: ['Turmeric crepe', 'Prawn & pork', 'Bean sprouts', 'Vietnamese mint', 'House sauce'],
    image: './images/dishes/banh-xeo-clean.webp',
    transparentCutout: true,
    imageScale: 1.38,
    isHeroFeatured: true,
    garnishes: [
      { id: 'bx-g1', label: 'Crisp Lettuce', type: 'lettuce', x: -12, y: 18, rotate: -16, scale: 1.08, delay: 0.08, floatAmp: 9, floatDuration: 5.0 },
      { id: 'bx-g2', label: 'Vietnamese Mint', type: 'mint-leaf', x: 95, y: 15, rotate: 26, scale: 1.05, delay: 0.16, floatAmp: 8, floatDuration: 4.6 },
      { id: 'bx-g3', label: 'Bean Sprouts', type: 'bean-sprouts', x: -8, y: 78, rotate: -24, scale: 1.04, delay: 0.24, floatAmp: 7, floatDuration: 4.9 },
      { id: 'bx-g4', label: 'Red Chili', type: 'chili-slice', x: 91, y: 81, rotate: 30, scale: 1.0, delay: 0.3, floatAmp: 8, floatDuration: 5.4 },
    ],
  },
  {
    id: 'stir-fried-rice',
    name: 'Stir-Fried Rice',
    vietnameseTitle: 'Cơm Rang',
    category: 'vietnamese',
    dietary: ['GF', 'DF'],
    variants: [
      { label: 'Chicken', price: 22 },
      { label: 'Prawn', price: 24 },
      { label: 'Tofu', price: 24 },
    ],
    description:
      'Wok-tossed fragrant fried rice with crisp seasonal vegetables and house aromatics.',
    ingredients: ['Wok-tossed rice', 'Seasonal greens', 'Crispy shallots', 'Scallions', 'Fresh lime'],
    image: './images/dishes/stir-fried-rice.webp',
    isHeroFeatured: true,
    garnishes: [
      { id: 'fr-g1', label: 'Scallions', type: 'scallion', x: -10, y: 16, rotate: -20, scale: 1.06, delay: 0.08, floatAmp: 8, floatDuration: 4.7 },
      { id: 'fr-g2', label: 'Crispy Shallots', type: 'crispy-shallot', x: 95, y: 19, rotate: 16, scale: 1.05, delay: 0.16, floatAmp: 9, floatDuration: 5.1 },
      { id: 'fr-g3', label: 'Lime Wedge', type: 'lime-wedge', x: -8, y: 79, rotate: -22, scale: 1.08, delay: 0.24, floatAmp: 8, floatDuration: 4.8 },
      { id: 'fr-g4', label: 'Coriander', type: 'coriander', x: 91, y: 80, rotate: 24, scale: 1.04, delay: 0.3, floatAmp: 7, floatDuration: 4.4 },
    ],
  },
  {
    id: 'chicken-tenderloin-rice-bowl',
    name: 'Chicken Tenderloin Rice Bowl',
    vietnameseTitle: 'Cơm Gà',
    category: 'vietnamese',
    dietary: ['GF', 'DF'],
    price: 20,
    description:
      'Tender chicken over steamed rice with fresh salad, teriyaki sauce & mayonnaise.',
    ingredients: ['Chicken tenderloin', 'Steamed jasmine rice', 'Teriyaki glaze', 'Creamy mayo', 'Crisp salad'],
    image: './images/dishes/chicken-tenderloin-clean.webp',
    transparentCutout: true,
    imageScale: 0.95,
    isHeroFeatured: true,
    garnishes: [
      { id: 'ct-g1', label: 'Toasted Sesame', type: 'sesame', x: -11, y: 16, rotate: -14, scale: 1.05, delay: 0.08, floatAmp: 8, floatDuration: 4.8 },
      { id: 'ct-g2', label: 'Cucumber', type: 'cucumber', x: 95, y: 18, rotate: 20, scale: 1.06, delay: 0.16, floatAmp: 9, floatDuration: 5.3 },
      { id: 'ct-g3', label: 'Microgreens', type: 'microgreens', x: -8, y: 80, rotate: -18, scale: 1.04, delay: 0.24, floatAmp: 7, floatDuration: 4.5 },
      { id: 'ct-g4', label: 'Spring Onion', type: 'scallion', x: 91, y: 79, rotate: 28, scale: 1.05, delay: 0.3, floatAmp: 8, floatDuration: 5.0 },
    ],
  },
  {
    id: 'lemongrass-beef-rice-bowl',
    name: 'Lemongrass Beef Rice Bowl',
    vietnameseTitle: 'Cơm Bò Xào Sả',
    category: 'vietnamese',
    dietary: ['GF', 'DF'],
    price: 24,
    description:
      'Stir-fried lemongrass beef, onion, fresh salad & house-made sauce over steamed rice.',
    ingredients: ['Lemongrass beef', 'Caramelized onion', 'Roasted peanuts', 'Steamed rice', 'Fresh salad'],
    image: './images/dishes/lemongrass-beef-bowl.webp',
    isHeroFeatured: true,
    garnishes: [
      { id: 'lb-g1', label: 'Lemongrass', type: 'lemongrass', x: -11, y: 14, rotate: -25, scale: 1.08, delay: 0.08, floatAmp: 8, floatDuration: 4.9 },
      { id: 'lb-g2', label: 'Roasted Peanuts', type: 'peanuts', x: 95, y: 18, rotate: 16, scale: 1.04, delay: 0.16, floatAmp: 9, floatDuration: 5.2 },
      { id: 'lb-g3', label: 'Red Chili', type: 'chili-slice', x: -7, y: 80, rotate: -20, scale: 1.02, delay: 0.24, floatAmp: 7, floatDuration: 4.4 },
      { id: 'lb-g4', label: 'Coriander', type: 'coriander', x: 91, y: 81, rotate: 26, scale: 1.06, delay: 0.3, floatAmp: 9, floatDuration: 4.7 },
    ],
  },
  {
    id: 'banh-my',
    name: 'Bánh Mỳ | VN Baguette',
    vietnameseTitle: 'Bánh Mỳ',
    category: 'vietnamese',
    variants: [
      { label: 'Chicken', price: 16 },
      { label: 'Pork', price: 16 },
    ],
    description:
      'Crisp baguette with pate, pork sausage, house-made aioli and sauce, carrot & radish pickles, and coriander.',
    ingredients: ['Crisp baguette', 'House pâté & aioli', 'Pork sausage', 'Carrot & daikon', 'Coriander'],
    image: './images/dishes/banh-my-clean.webp',
    transparentCutout: true,
    imageScale: 1.17,
    isHeroFeatured: true,
    garnishes: [
      { id: 'bm-g1', label: 'Carrot & Daikon', type: 'pickled-daikon', x: -11, y: 15, rotate: -18, scale: 1.08, delay: 0.08, floatAmp: 9, floatDuration: 4.8 },
      { id: 'bm-g2', label: 'Coriander', type: 'coriander', x: 95, y: 17, rotate: 22, scale: 1.05, delay: 0.16, floatAmp: 8, floatDuration: 5.1 },
      { id: 'bm-g3', label: 'Sliced Chili', type: 'chili-slice', x: -8, y: 79, rotate: -24, scale: 1.02, delay: 0.24, floatAmp: 7, floatDuration: 4.5 },
      { id: 'bm-g4', label: 'Cucumber', type: 'cucumber', x: 92, y: 80, rotate: 26, scale: 1.06, delay: 0.3, floatAmp: 9, floatDuration: 4.9 },
    ],
  },
];

export const ALL_DAY_MENU_ITEMS: MenuItem[] = [
  ...HERO_VIETNAMESE_DISHES,

  // Most Loved
  {
    id: 'big-breakfast',
    name: 'Big Breakfast',
    category: 'most-loved',
    price: 34,
    dietary: ['GF & DF Available'],
    description:
      'Two free-range eggs, crispy bacon, beef sausage or spicy chorizo, sautéed mushrooms, hash browns, baked beans & toast.',
    note: 'Optional upgrade: Scrambled eggs +$2',
    choices: ['Beef Sausage', 'Spicy Chorizo'],
    upgrade: { label: 'Upgrade to Scrambled Eggs', price: 2 },
    image: './images/dishes/big-breakfast.webp',
  },
  {
    id: 'eggs-benedict',
    name: 'Eggs Benedict',
    category: 'most-loved',
    price: 25,
    dietary: ['GF Available'],
    description:
      'Choice of Bacon or Mushroom. Poached free-range eggs, spinach, hollandaise, English muffin or house-made toast.',
    choices: ['Bacon', 'Mushroom'],
    image: './images/dishes/eggs-benedict.webp',
  },
  {
    id: 'waffles',
    name: 'Waffles',
    category: 'most-loved',
    price: 25,
    description: 'Bacon, seasonal fruits, maple syrup & Chantilly cream.',
    image: './images/dishes/waffles.webp',
  },
  {
    id: 'eggs-and-bacon',
    name: 'Eggs & Bacon',
    category: 'most-loved',
    price: 19,
    dietary: ['GF Available'],
    description: 'Two eggs cooked your way, crispy bacon & house-made toast.',
    choices: ['Poached', 'Fried', 'Scrambled'],
    image: './images/dishes/eggs-and-bacon.webp',
  },
  {
    id: 'eggs-on-toast',
    name: 'Eggs on Toast',
    category: 'most-loved',
    price: 14,
    dietary: ['GF Available'],
    description: 'Two eggs cooked your way on house-made toast.',
    choices: ['Poached', 'Fried', 'Scrambled'],
    image: './images/dishes/eggs-on-toast.webp',
  },
  {
    id: 'muesli',
    name: 'Muesli',
    category: 'most-loved',
    price: 16,
    description: 'Grains, nuts, yoghurt, milk & seasonal fruits.',
    image: './images/dishes/muesli.webp',
  },
  {
    id: 'smashed-avocado',
    name: 'Smashed Avocado',
    category: 'most-loved',
    price: 20,
    dietary: ['GF & DF Available'],
    description: 'Creamy avocado & feta on house-made toast.',
    image: './images/dishes/smashed-avocado.webp',
  },
  {
    id: 'toasted-sandwich',
    name: 'Toasted Sandwich',
    category: 'most-loved',
    price: 14.5,
    dietary: ['GF & DF Available'],
    description:
      'Choose any 3 fillings: Egg, Ham, Cheese, Tomato, Onion, Pineapple, Mushroom.',
    image: './images/dishes/toasted-sandwich.webp',
  },

  // Burgers & Toasties
  {
    id: 'kiwi-burger',
    name: 'Kiwi Burger',
    category: 'burgers-toasties',
    price: 25,
    description:
      'Beef patty, bacon, fried egg, cheese, lettuce, tomato, BBQ sauce, red onion & fries.',
    image: './images/dishes/kiwi-burger.webp',
  },
  {
    id: 'chicken-bacon-burger',
    name: 'Chicken & Bacon Burger',
    category: 'burgers-toasties',
    price: 25,
    description:
      'Fried chicken, bacon, cheese, lettuce, tomato, cranberry-tomato sauce & fries.',
    image: './images/dishes/chicken-bacon-burger.webp',
  },
  {
    id: 'belt-toasty',
    name: 'B.E.L.T.',
    category: 'burgers-toasties',
    price: 23,
    description: 'Bacon, egg, lettuce & tomato on toasted bread with fries.',
    image: './images/dishes/belt-toasty.webp',
  },
  {
    id: 'smoked-chicken-bacon-toasty',
    name: 'Smoked Chicken & Bacon Toasty',
    category: 'burgers-toasties',
    price: 23,
    description:
      'Smoked chicken, crispy bacon, cheese, red onion, cranberry sauce & fries.',
    image: './images/dishes/smoked-chicken-bacon-toasty.webp',
  },

  // Fresh From The Sea
  {
    id: 'fish-and-chips',
    name: 'Fish & Chips',
    category: 'fresh-from-sea',
    price: 32,
    description:
      'Beer-battered or pan-fried fish of the day, salad, fries & tartare sauce.',
    choices: ['Beer-Battered', 'Pan-Fried'],
    image: './images/dishes/fish-and-chips.webp',
  },
  {
    id: 'fish-tacos',
    name: 'Fish Tacos',
    category: 'fresh-from-sea',
    price: 22.5,
    description:
      'Two fish tacos with fresh salad, sweet chilli drizzle or tartare sauce.',
    choices: ['Sweet Chilli Drizzle', 'Tartare Sauce'],
    image: './images/dishes/fish-tacos.webp',
  },

  // Fresh Salads
  {
    id: 'prawn-citrus-salad',
    name: 'Prawn & Citrus Salad',
    category: 'fresh-salads',
    price: 24,
    description: 'Pan-fried prawns, fresh greens, citrus & tangy house dressing.',
    image: './images/dishes/prawn-citrus-salad.webp',
  },
  {
    id: 'chicken-bacon-salad',
    name: 'Chicken & Bacon Salad',
    category: 'fresh-salads',
    price: 22,
    description: 'Smoked chicken, bacon, toasted nuts & seasonal greens.',
    image: './images/dishes/chicken-bacon-salad.webp',
  },
  {
    id: 'rainbow-salad',
    name: 'Rainbow Salad',
    category: 'fresh-salads',
    price: 22,
    description: 'Colourful seasonal vegetables, feta & house dressing.',
    image: './images/dishes/rainbow-salad.webp',
  },

  // All-Type Pizzas
  {
    id: 'meat-lovers-pizza',
    name: 'Meat Lovers',
    category: 'pizzas',
    price: 24.5,
    description:
      'Ham, chorizo, salami, bacon, mushroom, red onion & BBQ sauce.',
    image: './images/dishes/meat-lovers-pizza.webp',
  },
  {
    id: 'chicken-bacon-brie-pizza',
    name: 'Chicken, Bacon & Brie',
    category: 'pizzas',
    price: 24.5,
    description:
      'Smoked chicken, bacon, brie, red onion & cranberry sauce.',
    image: './images/dishes/chicken-bacon-brie-pizza.webp',
  },
  {
    id: 'hawaiian-pizza',
    name: 'Hawaiian',
    category: 'pizzas',
    price: 20,
    description: 'Ham, pineapple, mozzarella & sweet chilli.',
    image: './images/dishes/hawaiian-pizza.webp',
  },
  {
    id: 'garlic-parmesan-pizza',
    name: 'Garlic Parmesan',
    category: 'pizzas',
    price: 17,
    description: 'Garlic butter, mozzarella & parmesan.',
    image: './images/dishes/garlic-parmesan-pizza.webp',
  },
  {
    id: 'vegan-pizza',
    name: 'Vegan Pizza',
    category: 'pizzas',
    price: 23,
    dietary: ['Vegan'],
    description: 'Seasonal vegetables, mushrooms & sweet chilli.',
    image: './images/dishes/vegan-pizza.webp',
  },

  // Sharing Plates
  {
    id: 'chicken-nibbles',
    name: 'Chicken Nibbles (6)',
    category: 'sharing-plates',
    price: 13,
    description: 'Six crispy seasoned chicken nibbles served piping hot.',
    image: './images/dishes/chicken-nibbles.webp',
  },
  {
    id: 'fries',
    name: 'Fries',
    category: 'sharing-plates',
    variants: [
      { label: 'Small', price: 6 },
      { label: 'Large', price: 10 },
    ],
    description: 'Golden crisp shoestring fries seasoned with sea salt.',
    image: './images/dishes/fries.webp',
  },
  {
    id: 'loaded-fries',
    name: 'Loaded Fries',
    category: 'sharing-plates',
    price: 16.5,
    description: 'Bacon, cheese, sour cream & sweet chilli.',
    image: './images/dishes/loaded-fries.webp',
  },
  {
    id: 'wedges',
    name: 'Wedges',
    category: 'sharing-plates',
    price: 12,
    description: 'Sweet chilli & sour cream.',
    image: './images/dishes/wedges.webp',
  },
  {
    id: 'loaded-wedges',
    name: 'Loaded Wedges',
    category: 'sharing-plates',
    price: 18.5,
    description: 'Bacon, cheese, sour cream & sweet chilli.',
    image: './images/dishes/loaded-wedges.webp',
  },

  // Kids Menu
  {
    id: 'kids-scrambled-eggs',
    name: 'Scrambled Eggs',
    category: 'kids-menu',
    price: 13,
    description: 'With house-made toast.',
    image: './images/dishes/kids-scrambled-eggs.webp',
  },
  {
    id: 'kids-waffle',
    name: 'Kids Waffle',
    category: 'kids-menu',
    price: 15,
    description: 'Banana, berries, maple syrup & Chantilly cream.',
    image: './images/dishes/kids-waffle.webp',
  },
  {
    id: 'kids-chicken-nuggets',
    name: 'Chicken Nuggets (5)',
    category: 'kids-menu',
    price: 13,
    description: 'Served with fries.',
    image: './images/dishes/kids-chicken-nuggets.webp',
  },
  {
    id: 'junior-bacon-egg',
    name: 'Junior Bacon & Egg',
    category: 'kids-menu',
    price: 13,
    description: 'Bacon, fried egg & toast.',
    image: './images/dishes/junior-bacon-egg.webp',
  },
  {
    id: 'kids-wedges',
    name: 'Kids Wedges',
    category: 'kids-menu',
    price: 13,
    description: 'With melted cheese.',
    image: './images/dishes/kids-wedges.webp',
  },
];

export const MENU_ADD_ONS: AddOnItem[] = [
  { id: 'addon-mushrooms', name: 'Mushrooms', price: 4 },
  { id: 'addon-avocado', name: 'Avocado', price: 4 },
  { id: 'addon-beef-sausage', name: 'Beef Sausage', price: 6 },
  { id: 'addon-bacon', name: 'Bacon (3 slices)', price: 6 },
  { id: 'addon-fried-poached-egg', name: 'Fried/Poached Egg', price: 3 },
  { id: 'addon-scrambled-egg', name: 'Scrambled Egg', price: 4 },
  { id: 'addon-hash-browns', name: 'Hash Browns (2)', price: 6 },
  { id: 'addon-tomato', name: 'Tomato', price: 2 },
];
