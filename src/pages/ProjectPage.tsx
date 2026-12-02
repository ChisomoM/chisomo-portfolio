import React, { useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { categoryArt, projects } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Waves } from '../components/visual/Waves';
import { Magnetic, Reveal, Stagger, StaggerItem, ease } from '../motion';

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: ease.out } },
};

export const ProjectPage: React.FC = () => {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  const p = projects[index];
  useDocumentTitle(p?.title);
  const reduce = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const progress = useSpring(pageProgress, { stiffness: 140, damping: 30 });
  const { scrollYProgress } = useScroll({ target: headerRef, offset: ['start start', 'end start'] });
  const wavesY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);

  if (!p) return <Navigate to="/" replace />;
  const next = projects.at((index + 1) % projects.length)!;

  return (
    <article aria-labelledby="project-h">
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-royal to-signal" style={{ scaleX: progress }} />

      <header ref={headerRef} className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 opacity-70" style={{ background: `${categoryArt[p.category]}`, maskImage: 'linear-gradient(to bottom, black, transparent)' }} />
        <motion.div aria-hidden="true" className="absolute inset-0" style={{ y: wavesY }}>
          <Waves intensity={0.6} />
        </motion.div>
        <motion.div
          className="relative mx-auto flex max-w-page flex-col gap-6 px-5 pb-16 pt-32 md:px-8 md:pb-24 md:pt-44"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={rise}>
            <Link to="/#projects" viewTransition className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-mist hover:text-snow">
              <ArrowLeft size={16} /> All projects
            </Link>
          </motion.div>
          <motion.div variants={rise} className="flex flex-wrap items-center gap-3 text-[13px] text-haze">
            <span className="rounded-full bg-ink-950/55 px-3 py-1.5 font-semibold text-[#E3E8FA]">{p.category}</span>
            <span>{p.org}</span>
          </motion.div>
          <h1
            id="project-h"
            className="m-0 max-w-[16em] font-display text-[clamp(40px,6vw,84px)] font-bold leading-[1.02] tracking-[-0.03em] outline-none"
            style={{ viewTransitionName: `project-title-${p.id}` }}
          >
            {p.title}
          </h1>
          <motion.p variants={rise} className="m-0 max-w-[36em] text-[18px] text-mist md:text-[21px]">
            {p.summary}
          </motion.p>
        </motion.div>
      </header>

      <div className="mx-auto max-w-page px-5 pb-20 md:px-8">
        <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-px overflow-hidden rounded-[18px] border border-white/15 bg-white/15">
          {[
            { k: 'My role', v: p.role },
            { k: 'Organisation', v: p.org.split(' · ')[0] },
            { k: 'When', v: p.org.split(' · ')[1] ?? 'n/a' },
          ].map((m) => (
            <StaggerItem key={m.k} className="flex flex-col gap-1 bg-ink-950 px-6 py-5">
              <span className="text-[13px] text-haze">{m.k}</span>
              <span className="font-semibold">{m.v}</span>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-16 flex flex-wrap gap-12 md:mt-24">
          <Reveal className="min-w-0 flex-[1_1_240px]">
            <h2 className="m-0 font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight">What I built</h2>
          </Reveal>
          <Stagger as="ul" className="m-0 flex min-w-0 flex-[999_1_320px] list-none flex-col gap-3 p-0">
            {p.points.map((pt, i) => (
              <StaggerItem
                as="li"
                key={pt}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-[17px] text-mist transition-colors hover:border-signal/30 hover:text-snow"
              >
                <span className="font-display text-sm font-semibold text-signal">{String(i + 1).padStart(2, '0')}</span>
                {pt}
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="mt-16 flex flex-wrap gap-12 md:mt-24">
          <Reveal className="min-w-0 flex-[1_1_240px]">
            <h2 className="m-0 font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight">Stack</h2>
          </Reveal>
          <Stagger className="flex min-w-0 flex-[999_1_320px] flex-wrap gap-2.5" step={0.05}>
            {p.stack.map((s) => (
              <StaggerItem key={s}>
                <span className="inline-block rounded-full border border-signal/25 bg-signal/10 px-4 py-2 text-[15px] font-medium text-signal-pale transition-transform hover:-translate-y-0.5">{s}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {p.images && p.images.length > 0 && (
          <div className="mt-16 md:mt-24">
            <Reveal>
              <h2 className="m-0 mb-6 font-display text-[clamp(26px,3vw,36px)] font-bold leading-tight">Screens</h2>
            </Reveal>
            <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:-mx-8 md:px-8">
              {p.images.map((src, i) => (
                <Reveal key={src} delay={i * 0.08} className="w-[85%] shrink-0 snap-start md:w-[60%]">
                  <img src={src} alt={`${p.title} screen ${i + 1}`} loading="lazy" className="w-full rounded-2xl border border-white/10 transition-transform duration-500 hover:scale-[1.02]" />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <Reveal className="mt-20 md:mt-28">
          <Link
            to={`/projects/${next.id}`}
            viewTransition
            className="group relative block overflow-hidden rounded-[28px] border border-white/15 p-8 text-snow hover:text-snow md:p-12"
          >
            <span aria-hidden="true" className="absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-90" style={{ background: categoryArt[next.category] }} />
            <span className="relative flex flex-wrap items-end justify-between gap-6">
              <span className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-mist">Next project</span>
                <span className="font-display text-[clamp(28px,4vw,52px)] font-bold leading-tight" style={{ viewTransitionName: `project-title-${next.id}` }}>
                  {next.title}
                </span>
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-snow text-ink-950 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-2">
                <ArrowRight size={22} />
              </span>
            </span>
          </Link>
        </Reveal>

        <Reveal className="mt-12 flex justify-center">
          <Magnetic>
            <Link to="/contact" viewTransition className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-gradient-to-br from-royal to-signal px-7 font-bold text-ink-950 hover:text-ink-950">
              Talk to me about a project like this <ArrowRight size={18} />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </article>
  );
};
