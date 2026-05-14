"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// expo.out — the "luxury" easing used throughout
export const EXPO_OUT = "expo.out";

export { gsap, ScrollTrigger };
