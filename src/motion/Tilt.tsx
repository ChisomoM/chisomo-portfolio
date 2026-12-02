import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type HTMLMotionProps } from 'framer-motion';

/** Tilts a card slightly toward the cursor (max 4°). Mouse only. */
export const Tilt: React.FC<HTMLMotionProps<'div'> & { max?: number }> = ({ max = 4, children, style, ...rest }) => {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 180, damping: 20 });
  const sy = useSpring(py, { stiffness: 180, damping: 20 });
  const rotateY = useTransform(sx, (v) => v * max);
  const rotateX = useTransform(sy, (v) => v * -max);

  return (
    <motion.div
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      style={{ rotateX, rotateY, transformPerspective: 900, ...style }}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
