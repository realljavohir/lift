import { motion, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CursorRing() {
  const x = useSpring(0, { stiffness: 260, damping: 26, mass: 0.5 });
  const y = useSpring(0, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[100] hidden md:block"
      style={{
        left: -14,
        top: -14,
        translateX: x,
        translateY: y,
      }}
    >
      <div className="h-7 w-7 rounded-full border border-gold-500/50" />
    </motion.div>
  );
}
