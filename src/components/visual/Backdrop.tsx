import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/**
 * Fixed page background. The surface colour shifts as you scroll through the page
 * (deep ink → royal navy around Projects → ink again), and two soft glows drift at
 * different speeds for depth.
 */
export const Backdrop: React.FC = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const bg = useTransform(scrollYProgress, [0, 0.3, 0.55, 0.8, 1], ['#030A24', '#061137', '#071338', '#050E2E', '#030A24']);
  const glowA = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-30%']);
  const glowB = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '40%']);

  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" style={{ backgroundColor: bg }}>
      <motion.div
        className="absolute -right-[20vw] top-[10vh] h-[70vh] w-[70vw] rounded-full opacity-40 blur-[120px]"
        style={{ y: glowA, background: 'radial-gradient(closest-side, rgba(45,91,255,0.45), transparent)' }}
      />
      <motion.div
        className="absolute -left-[20vw] top-[50vh] h-[60vh] w-[60vw] rounded-full opacity-30 blur-[120px]"
        style={{ y: glowB, background: 'radial-gradient(closest-side, rgba(56,200,240,0.35), transparent)' }}
      />
    </motion.div>
  );
};
