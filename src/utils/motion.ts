export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_TURNTABLE = {
  type: 'spring' as const,
  stiffness: 170,
  damping: 26,
  mass: 0.9,
};

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 30,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

export const MODAL_BACKDROP_TRANSITION = {
  duration: 0.14,
  ease: 'easeOut' as const,
};

export const MODAL_PANEL_INITIAL = {
  opacity: 0,
  y: 8,
};

export const MODAL_PANEL_ANIMATE = {
  opacity: 1,
  y: 0,
  transition: { duration: 0.16, ease: EASE_EDITORIAL },
};

export const MODAL_PANEL_EXIT = {
  opacity: 0,
  y: 6,
  transition: { duration: 0.11, ease: 'easeIn' as const },
};
