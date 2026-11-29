import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import photo from '../../assets/chisomo.jpg';
import { siteData } from '../../data/site';
import { heroChips, rotatingWords } from '../../data/portfolio';

function wavePath(seed: number, count: number, amp: number) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const y = 120 + i * 22;
    const k = i * seed;
    d += `M -80 ${y + 120} C 320 ${y - amp + k}, 760 ${y + amp - k}, 1520 ${y - 60} `;
  }
  return d;
}

export const HeroSection: React.FC = () => {
  const reduce = useReducedMotion();
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setWord((w) => (w + 1) % rotatingWords.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  // Pointer parallax (desktop only; touch devices never fire pointer moves without a press)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const waveX = useTransform(sx, (v) => v * -24);
  const waveY = useTransform(sy, (v) => v * -16);
  const photoX = useTransform(sx, (v) => v * 12);
  const photoY = useTransform(sy, (v) => v * 10);
  const photoR = useTransform(sx, (v) => v * 1.2);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const waves = useMemo(() => ({ a: wavePath(1.6, 18, 140), b: wavePath(-1.2, 14, 190) }), []);

  return (
    <section aria-labelledby="hero-h" onPointerMove={onMove} onPointerLeave={onLeave} className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1000px 600px at 78% 30%, rgba(45,91,255,0.32), transparent 70%), radial-gradient(700px 500px at 20% 110%, rgba(56,200,240,0.16), transparent 70%)',
        }}
      />
      <motion.div aria-hidden="true" className="absolute -inset-10" style={{ x: waveX, y: waveY }}>
        <div className="absolute inset-0 motion-safe:animate-drift">
          <svg viewBox="0 0 1440 820" preserveAspectRatio="none" className="block h-full w-full">
            <path d={waves.a} fill="none" stroke="#8FB4FF" strokeOpacity="0.16" strokeWidth="1" />
            <path d={waves.b} fill="none" stroke="#38C8F0" strokeOpacity="0.22" strokeWidth="1" />
          </svg>
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-page flex-wrap items-center gap-10 px-5 pb-16 pt-28 md:gap-14 md:px-8 md:pb-24 md:pt-40">
        <div className="flex min-w-0 flex-[999_1_300px] flex-col gap-6 md:gap-[26px]">
          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-mist">
            <span className="h-2 w-2 rounded-full bg-signal motion-safe:animate-soft-pulse" />
            {siteData.title}
          </div>

          <h1 id="hero-h" className="m-0 font-display text-[clamp(40px,5.6vw,76px)] font-bold leading-[1.04] tracking-[-0.025em]">
            I build{' '}
            <span className="relative inline-block text-signal">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={rotatingWords[word]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="inline-block"
                >
                  {rotatingWords[word]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />
            and lead the teams behind them.
          </h1>

          <p className="m-0 max-w-[34em] text-[17px] text-mist md:text-[19px]">
            {siteData.profile} Currently Team Lead at GeePay.
          </p>

          <ul aria-label="What I do" className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {heroChips.map((c) => (
              <li key={c} className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-[#E3E8FA]">
                {c}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 pt-1.5">
            <a
              href="#contact"
              className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-gradient-to-br from-royal to-signal px-7 font-bold text-ink-950 transition-transform hover:scale-[1.03] hover:text-ink-950"
            >
              Contact me
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-[52px] items-center rounded-full border border-white/30 px-6 font-medium text-snow transition-colors hover:border-signal hover:text-snow"
            >
              See my projects
            </a>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_280px] justify-center">
          <motion.div className="relative w-full max-w-[320px] md:max-w-[420px]" style={{ x: photoX, y: photoY, rotate: photoR }}>
            <div aria-hidden="true" className="absolute -inset-3.5 rounded-[34px] border border-signal/35" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-800 shadow-[0_40px_120px_rgba(20,60,200,0.45)]">
              <img src={photo} alt={`Portrait of ${siteData.name}`} className="block h-full w-full object-cover object-[center_18%]" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-950/85 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
