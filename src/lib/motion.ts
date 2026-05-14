// Luxury cubic-bezier — the "expensive site" ease used throughout
export const LUXURY_EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
export const LUXURY_DURATION = 0.8;

export const luxuryTransition = (delay = 0) => ({
  ease: LUXURY_EASE,
  duration: LUXURY_DURATION,
  delay,
});

// Shared variant factory — respects once:false (returns to initial on exit)
export const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ease: LUXURY_EASE, duration: LUXURY_DURATION, delay },
  },
});

export const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { ease: LUXURY_EASE, duration: LUXURY_DURATION, delay },
  },
});

export const scaleUp = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { ease: LUXURY_EASE, duration: LUXURY_DURATION, delay },
  },
});

// Shared viewport config — once:false so elements animate out on scroll-away
export const VIEWPORT = { once: false, amount: 0.3 } as const;
