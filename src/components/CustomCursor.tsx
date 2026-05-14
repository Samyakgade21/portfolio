"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);

  // Fast spring for the dot
  const dotX = useSpring(rawX, { stiffness: 500, damping: 32, mass: 0.4 });
  const dotY = useSpring(rawY, { stiffness: 500, damping: 32, mass: 0.4 });

  // Slower spring for the ring (lags behind intentionally)
  const ringX = useSpring(rawX, { stiffness: 120, damping: 22, mass: 0.6 });
  const ringY = useSpring(rawY, { stiffness: 120, damping: 22, mass: 0.6 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [data-cursor-hover]")) setHovering(true);
    };
    const onOut = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("a, button, [data-cursor-hover]")) setHovering(false);
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [rawX, rawY]);

  return (
    <>
      {/* Main dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor: hovering ? "transparent" : "white",
          border: hovering ? "1.5px solid rgba(255,255,255,0.6)" : "none",
          backdropFilter: hovering ? "blur(6px)" : "none",
          mixBlendMode: hovering ? "normal" : "difference",
        }}
        animate={{
          width: clicking ? 8 : hovering ? 44 : 10,
          height: clicking ? 8 : hovering ? 44 : 10,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      />
      {/* Lagging ring — desktop only */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full hidden md:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: 34,
          height: 34,
          border: "1px solid rgba(255,255,255,0.18)",
        }}
        animate={{ opacity: hovering ? 0 : 0.6 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
