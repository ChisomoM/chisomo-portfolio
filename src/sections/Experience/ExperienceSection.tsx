import React from 'react';
import { jobs } from '../../data/portfolio';
import { siteData } from '../../data/site';
import { Reveal, Stagger, StaggerItem } from '../../motion';
import { Page } from '../shared';

export const ExperienceSection: React.FC = () => (
  <Page aria-labelledby="experience-h" className="pb-14 pt-8 md:pb-[72px] md:pt-12">
    <Reveal className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
      <h2 id="experience-h" className="m-0 font-display text-[22px] font-bold">Experience, briefly</h2>
      <a href={siteData.cvPath} target="_blank" rel="noreferrer" className="text-[15px] font-semibold text-signal-light hover:text-signal-pale">
        Full resume ↓
      </a>
    </Reveal>
    <Stagger as="ol" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-px overflow-hidden rounded-[18px] border border-white/15 bg-white/15 p-0">
      {jobs.map((j) => (
        <StaggerItem as="li" key={`${j.org}-${j.when}`} className="flex flex-col gap-0.5 bg-ink-950 px-6 py-[22px] transition-colors hover:bg-ink-900">
          <span className="text-[13px] text-haze">{j.when}</span>
          <span className="text-base font-semibold">{j.role}</span>
          <span className="text-sm text-signal-light">{j.org}</span>
        </StaggerItem>
      ))}
    </Stagger>
  </Page>
);
