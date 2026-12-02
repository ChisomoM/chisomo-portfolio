import React, { useMemo } from 'react';
import { motion, type MotionValue } from 'framer-motion';

function wavePath(seed: number, count: number, amp: number) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const y = 120 + i * 22;
    const k = i * seed;
    d += `M -80 ${y + 120} C 320 ${y - amp + k}, 760 ${y + amp - k}, 1520 ${y - 60} `;
  }
  return d;
}

/** The brand's flowing line field. `intensity` lowers opacity for quieter pages. */
export const Waves: React.FC<{ x?: MotionValue<number>; y?: MotionValue<number>; intensity?: number; className?: string }> = ({
  x,
  y,
  intensity = 1,
  className = 'absolute -inset-10',
}) => {
  const d = useMemo(() => ({ a: wavePath(1.6, 18, 140), b: wavePath(-1.2, 14, 190) }), []);
  return (
    <motion.div aria-hidden="true" className={className} style={{ x, y }}>
      <div className="absolute inset-0 motion-safe:animate-drift">
        <svg viewBox="0 0 1440 820" preserveAspectRatio="none" className="block h-full w-full">
          <path d={d.a} fill="none" stroke="#8FB4FF" strokeOpacity={0.16 * intensity} strokeWidth="1" />
          <path d={d.b} fill="none" stroke="#38C8F0" strokeOpacity={0.22 * intensity} strokeWidth="1" />
        </svg>
      </div>
    </motion.div>
  );
};
