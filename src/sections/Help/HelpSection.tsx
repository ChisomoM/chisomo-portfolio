import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { problems } from '../../data/portfolio';
import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem } from '../../motion';
import { Eyebrow, Page, SectionTitle } from '../shared';

export const HelpSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const current = problems[active];

  return (
    <Page id="help" aria-labelledby="help-h" className="scroll-mt-20 pb-12 pt-16 md:pb-[72px] md:pt-[104px]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <Eyebrow>How I can help</Eyebrow>
          <SectionTitle id="help-h" className="max-w-[16em]">Tell me the problem. I'll show you the plan.</SectionTitle>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="m-0 max-w-[24em] text-haze">Pick what sounds most like you.</p>
        </Reveal>
      </div>

      <div className="flex flex-wrap items-stretch gap-7">
        <Stagger role="tablist" aria-label="Business problems" className="flex min-w-0 flex-[1_1_280px] flex-col gap-2.5">
          {problems.map((p, i) => {
            const on = i === active;
            return (
              <StaggerItem key={p.ask}>
              <button
                type="button"
                role="tab"
                id={`help-tab-${i}`}
                aria-selected={on}
                aria-controls="help-panel"
                onClick={() => setActive(i)}
                className={cn(
                  'group flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-base font-medium text-snow transition-colors',
                  on ? 'border-signal bg-signal/10' : 'border-white/15 bg-white/[0.03] hover:border-white/30',
                )}
              >
                <span>{p.ask}</span>
                <ArrowRight size={18} aria-hidden="true" className={cn('shrink-0 transition-transform duration-300 group-hover:translate-x-1', on ? 'text-signal' : 'text-[#56628C]')} />
              </button>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal
          delay={0.15}
          role="tabpanel"
          id="help-panel"
          aria-labelledby={`help-tab-${active}`}
          aria-live="polite"
          className="min-w-0 flex-[999_1_300px] rounded-[22px] border border-white/15 bg-gradient-to-br from-ink-700 to-ink-850 p-6 md:rounded-3xl md:p-9"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-6"
            >
              <div>
                <div className="mb-2 text-[13px] text-haze">What's usually going on</div>
                <p className="m-0 font-display text-xl font-semibold leading-snug md:text-2xl">{current.diagnosis}</p>
              </div>
              <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-3 p-0">
                {current.steps.map((s, i) => (
                  <motion.li
                    key={s.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i + 0.1, duration: 0.4 }}
                    className="flex flex-col gap-1.5 rounded-2xl border border-white/10 bg-white/5 p-[18px] transition-colors hover:border-signal/30"
                  >
                    <span className="text-xs font-semibold text-signal">STEP {i + 1}</span>
                    <span className="font-semibold">{s.title}</span>
                    <span className="text-sm text-haze">{s.body}</span>
                  </motion.li>
                ))}
              </ol>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div className="text-sm text-haze">
                  Where I've done this: <span className="font-semibold text-snow">{current.proof}</span>
                </div>
                <Link to="/contact" viewTransition className="font-semibold text-signal-light hover:text-signal-pale">Talk about yours →</Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </Page>
  );
};
