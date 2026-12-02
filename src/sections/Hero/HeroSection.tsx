import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import photo from '../../assets/chisomo.jpg';
import { siteData } from '../../data/site';
import { heroChips, rotatingWords } from '../../data/portfolio';
import { Waves } from '../../components/visual/Waves';
import { Magnetic, dur, ease, useIntroDone } from '../../motion';

const line = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: ease.out } },
};

export const HeroSection: React.FC = () => {
  const reduce = useReducedMotion();
  const ready = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const [word, setWord] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setWord((w) => (w + 1) % rotatingWords.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  // Mouse parallax (desktop pointer only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const waveX = useTransform(sx, (v) => v * -24);
  const waveY = useTransform(sy, (v) => v * -16);
  const photoX = useTransform(sx, (v) => v * 12);
  const photoY = useTransform(sy, (v) => v * 10);
  const photoR = useTransform(sx, (v) => v * 1.2);

  // Scroll-out: layers leave at different speeds for depth
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0.15]);
  const photoScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 0.92]);
  const photoScrollY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -40]);
  const wavesScrollY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 140]);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  return (
    <section
      ref={ref}
      aria-labelledby="hero-h"
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1000px 600px at 78% 30%, rgba(45,91,255,0.32), transparent 70%), radial-gradient(700px 500px at 20% 110%, rgba(56,200,240,0.16), transparent 70%)',
        }}
      />
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ y: wavesScrollY }} initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ duration: 1.6 }}>
        <Waves x={waveX} y={waveY} />
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-page flex-wrap items-center gap-10 px-5 pb-16 pt-28 md:gap-14 md:px-8 md:pb-24 md:pt-40">
        <motion.div
          className="flex min-w-0 flex-[999_1_300px] flex-col gap-6 md:gap-[26px]"
          style={{ y: textY, opacity: textOpacity }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
        >
          <motion.div variants={line} className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-mist">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-60 motion-safe:animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-signal" />
            </span>
            {siteData.title}
          </motion.div>

          <h1 id="hero-h" className="m-0 font-display text-[clamp(40px,5.6vw,76px)] font-bold leading-[1.04] tracking-[-0.025em]">
            <motion.span variants={line} className="block">
              I build{' '}
              <span className="relative inline-block text-signal">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={rotatingWords[word]}
                    initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                    transition={{ duration: 0.4, ease: ease.out }}
                    className="inline-block"
                  >
                    {rotatingWords[word]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.span>
            <motion.span variants={line} className="block">
              and lead the teams behind them.
            </motion.span>
          </h1>

          <motion.p variants={line} className="m-0 max-w-[34em] text-[17px] text-mist md:text-[19px]">
            {siteData.profile} Currently Team Lead at GeePay.
          </motion.p>

          <motion.ul variants={line} aria-label="What I do" className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {heroChips.map((c) => (
              <li key={c} className="rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm text-[#E3E8FA] transition-colors hover:border-signal/50 hover:bg-signal/10">
                {c}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={line} className="flex flex-wrap gap-3 pt-1.5">
            <Magnetic>
              <Link
                to="/contact"
                viewTransition
                className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-gradient-to-br from-royal to-signal px-7 font-bold text-ink-950 shadow-[0_10px_40px_rgba(45,91,255,0.35)] transition-transform hover:scale-[1.03] hover:text-ink-950 active:scale-[0.97]"
              >
                Contact me
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Link
              to="/#projects"
              className="inline-flex min-h-[52px] items-center rounded-full border border-white/30 px-6 font-medium text-snow transition-colors hover:border-signal hover:text-snow active:scale-[0.97]"
            >
              See my projects
            </Link>
          </motion.div>
        </motion.div>

        <div className="flex min-w-0 flex-[1_1_280px] justify-center">
          <motion.div className="relative w-full max-w-[320px] md:max-w-[420px]" style={{ x: photoX, y: photoY, rotate: photoR }}>
            <motion.div style={{ scale: photoScale, y: photoScrollY }}>
              <motion.div
                aria-hidden="true"
                className="absolute -inset-3.5 rounded-[34px] border border-signal/35"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={ready ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: dur.slow, ease: ease.out, delay: 0.5 }}
              />
              <motion.div
                className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-ink-800 shadow-[0_40px_120px_rgba(20,60,200,0.45)]"
                initial={{ clipPath: 'inset(100% 0% 0% 0% round 28px)' }}
                animate={ready ? { clipPath: 'inset(0% 0% 0% 0% round 28px)' } : {}}
                transition={{ duration: 1.4, ease: ease.out, delay: 0.15 }}
              >
                <motion.img
                  src={photo}
                  alt={`Portrait of ${siteData.name}`}
                  width={832}
                  height={1040}
                  fetchPriority="high"
                  className="block h-full w-full object-cover object-[center_18%]"
                  initial={{ scale: 1.15 }}
                  animate={ready ? { scale: 1 } : {}}
                  transition={{ duration: 1.6, ease: ease.out, delay: 0.15 }}
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink-950/85 to-transparent" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
