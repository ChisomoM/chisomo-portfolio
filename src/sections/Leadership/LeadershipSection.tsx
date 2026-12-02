import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { leadershipStats, principles } from '../../data/portfolio';
import { cn } from '../../lib/utils';
import { CountUp, Reveal, Stagger, StaggerItem } from '../../motion';
import { Eyebrow, Page } from '../shared';

export const LeadershipSection: React.FC = () => {
  const [open, setOpen] = useState<number>(0);

  return (
    <Page id="leadership" aria-labelledby="leadership-h" className="scroll-mt-20 py-12 md:py-[72px]">
      <Reveal className="flex flex-wrap gap-10 rounded-[22px] border border-white/15 bg-[linear-gradient(150deg,#0A1A52_0%,#050E2E_60%)] p-6 md:gap-14 md:rounded-[32px] md:p-14">
        <Stagger className="flex min-w-0 flex-[1_1_280px] flex-col gap-5">
          <StaggerItem><Eyebrow className="mb-0">Tech leadership</Eyebrow></StaggerItem>
          <StaggerItem><h2 id="leadership-h" className="m-0 font-display text-[clamp(30px,3.6vw,46px)] font-bold leading-[1.1] tracking-[-0.02em]">
            I lead the team and stay close to the code.
          </h2></StaggerItem>
          <StaggerItem><p className="m-0 text-[17px] text-mist">
            Good leadership in a small tech company means translating what the business needs into work engineers can own, then making sure it ships and stays up.
          </p></StaggerItem>
          <StaggerItem className="grid grid-cols-2 gap-4 pt-3">
            {leadershipStats.map((s) => (
              <div key={s.label} className="rounded-[18px] bg-white/5 p-5">
                <CountUp value={s.value} className="block font-display text-[44px] font-bold leading-none text-signal" />
                <div className="mt-1.5 text-sm text-haze">{s.label}</div>
              </div>
            ))}
          </StaggerItem>
        </Stagger>

        <Stagger delay={0.15} className="flex min-w-0 flex-[999_1_300px] flex-col gap-2.5">
          {principles.map((p, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem
                key={p.title}
                className={cn(
                  'rounded-[18px] border transition-colors',
                  isOpen ? 'border-signal/40 bg-signal/[0.07]' : 'border-white/10 bg-white/[0.02]',
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`principle-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-[18px] text-left font-display text-lg font-semibold text-snow md:text-[19px]"
                >
                  <span className="flex items-center gap-4">
                    <span className="font-body text-[13px] text-signal">0{i + 1}</span>
                    {p.title}
                  </span>
                  {isOpen ? <Minus size={20} className="shrink-0 text-signal-light" /> : <Plus size={20} className="shrink-0 text-signal-light" />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`principle-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 px-5 pb-5 text-[15px] text-mist md:pl-[52px]">{p.body}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Reveal>
    </Page>
  );
};
