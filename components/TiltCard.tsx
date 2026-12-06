"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

// Adapted from the 21st.dev "On hover tilt effect card" by prebuiltui
// (https://21st.dev/@prebuiltui/components/cards/on-hover-tilt-effect-card):
// the card tilts toward the pointer. Here it runs on springs, adds a soft gold glare,
// only reacts to a mouse, and stays flat for people who prefer reduced motion.
const MAX_TILT = 8;

export default function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 20 };
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), spring);
  const glare = useTransform([px, py], ([x, y]) =>
    `radial-gradient(circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgba(255,226,160,.35), transparent 55%)`);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      className={className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
    >
      {children}
      {!reduce && <motion.span className="glare" aria-hidden="true" style={{ background: glare }} />}
    </motion.div>
  );
}
