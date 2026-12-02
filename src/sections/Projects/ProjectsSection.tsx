import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categoryArt, projectFilters, projects, type Project } from '../../data/portfolio';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { cn } from '../../lib/utils';
import { Reveal, Stagger, StaggerItem, Tilt, ease } from '../../motion';
import { Eyebrow, SectionTitle } from '../shared';

type Filter = (typeof projectFilters)[number];

const ProjectCard: React.FC<{ p: Project; className?: string }> = ({ p, className }) => {
  const num = String(projects.indexOf(p) + 1).padStart(2, '0');
  return (
    <Tilt className={cn('group h-full', className)}>
      <Link
        to={`/projects/${p.id}`}
        viewTransition
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-850/90 text-snow transition-[border-color,box-shadow] duration-300 hover:border-signal/50 hover:text-snow hover:shadow-[0_30px_80px_rgba(20,60,200,0.35)]"
      >
        <div aria-hidden="true" className="relative h-[150px] overflow-hidden" style={{ background: categoryArt[p.category] }}>
          <span className="absolute -bottom-[18px] right-5 font-display text-[120px] font-extrabold leading-none text-white/10 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2 group-hover:scale-105">
            {num}
          </span>
          <span className="absolute left-5 top-5 rounded-full bg-ink-950/55 px-3 py-1.5 text-xs font-semibold text-[#E3E8FA]">{p.category}</span>
          <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-ink-950/55 text-snow -rotate-45 opacity-0 transition-[opacity,transform] duration-300 group-hover:rotate-0 group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="text-[13px] text-haze">{p.org}</div>
          <h3 className="m-0 font-display text-2xl font-bold leading-tight" style={{ viewTransitionName: `project-title-${p.id}` }}>
            {p.title}
          </h3>
          <p className="m-0 text-[15px] text-mist">{p.summary}</p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {p.stack.slice(0, 4).map((s) => (
              <span key={s} className="rounded-full bg-signal/10 px-2.5 py-1 text-xs font-medium text-signal-pale">{s}</span>
            ))}
          </div>
          <span className="pt-2 text-[15px] font-semibold text-signal-light transition-colors group-hover:text-signal-pale">View case study →</span>
        </div>
      </Link>
    </Tilt>
  );
};

const Filters: React.FC<{ filter: Filter; onChange: (f: Filter) => void }> = ({ filter, onChange }) => (
  <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
    {projectFilters.map((f) => (
      <motion.button
        key={f}
        type="button"
        aria-pressed={filter === f}
        onClick={() => onChange(f)}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'relative isolate min-h-11 rounded-full border px-[18px] text-sm font-semibold transition-colors',
          filter === f ? 'border-snow text-ink-950' : 'border-white/20 text-mist hover:border-white/40 hover:text-snow',
        )}
      >
        {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-snow" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
        {f}
      </motion.button>
    ))}
  </div>
);

const Header: React.FC<{ filter: Filter; onChange: (f: Filter) => void; right?: React.ReactNode }> = ({ filter, onChange, right }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
    <Reveal>
      <Eyebrow>Notable projects</Eyebrow>
      <SectionTitle id="projects-h" className="max-w-[15em]">A few things I've designed, built and led.</SectionTitle>
    </Reveal>
    <Reveal delay={0.1} className="flex flex-col items-start gap-4 md:items-end">
      <Filters filter={filter} onChange={onChange} />
      {right}
    </Reveal>
  </div>
);

/** Desktop: vertical scroll drives the cards sideways while the section is pinned. */
const HorizontalReel: React.FC<{ items: Project[]; filter: Filter; onFilter: (f: Filter) => void }> = ({ items, filter, onFilter }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [index, setIndex] = useState(1);

  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [items.length]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => setIndex(Math.min(items.length, Math.max(1, Math.round(v * (items.length - 1)) + 1))));

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-h"
      className="relative scroll-mt-0"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-page px-8 pt-16">
          <Header
            filter={filter}
            onChange={onFilter}
            right={
              <div className="flex items-center gap-4 text-sm text-haze" aria-hidden="true">
                <span className="font-display font-semibold tabular-nums text-snow">
                  {String(index).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
                <span className="relative h-0.5 w-32 overflow-hidden rounded-full bg-white/15">
                  <motion.span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-royal to-signal" style={{ width: bar }} />
                </span>
                <span>Keep scrolling</span>
              </div>
            }
          />
        </div>
        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 pl-[max(32px,calc((100vw-1240px)/2+32px))] pr-[10vw]">
          <AnimatePresence mode="popLayout">
            {items.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: ease.out }}
                className="w-[380px] shrink-0"
              >
                <ProjectCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

/** Phones, tablets and reduced motion: a normal grid that reveals as you scroll. */
const ProjectGrid: React.FC<{ items: Project[]; filter: Filter; onFilter: (f: Filter) => void }> = ({ items, filter, onFilter }) => (
  <section id="projects" aria-labelledby="projects-h" className="mx-auto max-w-page scroll-mt-20 px-5 py-12 md:px-8 md:py-[72px]">
    <Header filter={filter} onChange={onFilter} />
    <Stagger key={filter} className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-5">
      {items.map((p) => (
        <StaggerItem key={p.id} className="h-full">
          <ProjectCard p={p} />
        </StaggerItem>
      ))}
    </Stagger>
  </section>
);

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<Filter>('All');
  const reduce = useReducedMotion();
  const wide = useMediaQuery('(min-width: 1024px) and (min-height: 700px)');
  const items = projects.filter((p) => filter === 'All' || p.category === filter);

  return wide && !reduce ? (
    <HorizontalReel items={items} filter={filter} onFilter={setFilter} />
  ) : (
    <ProjectGrid items={items} filter={filter} onFilter={setFilter} />
  );
};
