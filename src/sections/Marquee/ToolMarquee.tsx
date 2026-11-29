import React from 'react';
import { tools } from '../../data/portfolio';

export const ToolMarquee: React.FC = () => {
  const items = [...tools, ...tools];
  return (
    <div aria-label="Tools I work with" className="overflow-hidden border-y border-white/10 bg-ink-900">
      <ul className="m-0 flex w-max list-none gap-12 whitespace-nowrap p-0 py-[22px] font-display text-lg font-semibold text-dim motion-safe:animate-marquee hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <li key={`${t}-${i}`} aria-hidden={i >= tools.length} className="inline-flex items-center gap-12">
            {t}
            <span aria-hidden="true" className="text-royal">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
