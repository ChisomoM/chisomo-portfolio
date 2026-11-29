import React, { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { categoryArt, projectFilters, projects } from '../../data/portfolio';
import { cn } from '../../lib/utils';
import { Eyebrow, Page, SectionTitle } from '../shared';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>('All');
  const [open, setOpen] = useState<string | null>(null);
  const shown = projects.filter((p) => filter === 'All' || p.category === filter);

  return (
    <Page id="projects" aria-labelledby="projects-h" className="scroll-mt-20 py-12 md:py-[72px]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Notable projects</Eyebrow>
          <SectionTitle id="projects-h" className="max-w-[15em]">A few things I've designed, built and led.</SectionTitle>
        </div>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setOpen(null);
              }}
              className={cn(
                'min-h-11 rounded-full border px-[18px] text-sm font-semibold transition-colors',
                filter === f ? 'border-snow bg-snow text-ink-950' : 'border-white/20 text-mist hover:border-white/40 hover:text-snow',
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <LayoutGroup>
        <motion.div layout className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-5">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => {
              const isOpen = open === p.id;
              const num = String(projects.indexOf(p) + 1).padStart(2, '0');
              return (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className={cn(
                    'flex flex-col overflow-hidden rounded-3xl border bg-ink-850 transition-colors',
                    isOpen ? 'border-signal/50' : 'border-white/10 hover:border-white/25',
                  )}
                >
                  <div aria-hidden="true" className="relative h-[150px] overflow-hidden" style={{ background: categoryArt[p.category] }}>
                    <span className="absolute -bottom-[18px] right-5 font-display text-[120px] font-extrabold leading-none text-white/10">{num}</span>
                    <span className="absolute left-5 top-5 rounded-full bg-ink-950/55 px-3 py-1.5 text-xs font-semibold text-[#E3E8FA]">{p.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <div className="text-[13px] text-haze">{p.org}</div>
                    <h3 className="m-0 font-display text-2xl font-bold leading-tight">{p.title}</h3>
                    <p className="m-0 text-[15px] text-mist">{p.summary}</p>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`project-${p.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-3 pt-2">
                            <div className="text-[13px] text-haze">
                              My role: <span className="text-snow">{p.role}</span>
                            </div>
                            <ul className="m-0 flex flex-col gap-1.5 pl-[18px] text-sm text-mist">
                              {p.points.map((pt) => (
                                <li key={pt}>{pt}</li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-1.5">
                              {p.stack.map((s) => (
                                <span key={s} className="rounded-full bg-signal/10 px-2.5 py-1 text-xs font-medium text-signal-pale">{s}</span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="mt-auto pt-2">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`project-${p.id}`}
                        onClick={() => setOpen(isOpen ? null : p.id)}
                        className="min-h-11 text-[15px] font-semibold text-signal-light hover:text-signal-pale"
                      >
                        {isOpen ? 'Show less ↑' : 'More details ↓'}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </Page>
  );
};
