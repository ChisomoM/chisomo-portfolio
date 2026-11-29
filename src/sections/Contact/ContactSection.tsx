import React, { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { contactNeeds } from '../../data/portfolio';
import { siteData } from '../../data/site';
import { cn } from '../../lib/utils';
import { Eyebrow } from '../shared';

export const ContactSection: React.FC = () => {
  const [need, setNeed] = useState(0);
  const [copied, setCopied] = useState(false);
  const mailto = `mailto:${siteData.email}?subject=${encodeURIComponent(`Project enquiry: ${contactNeeds[need]}`)}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = mailto;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-h" className="relative scroll-mt-20 overflow-hidden border-t border-white/10">
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(900px 500px at 50% 120%, rgba(45,91,255,0.35), transparent 70%)' }} />
      <div className="relative mx-auto flex max-w-page flex-col items-center gap-7 px-5 pb-16 pt-16 text-center md:px-8 md:pb-[88px] md:pt-[104px]">
        <Eyebrow className="mb-0">Start a conversation</Eyebrow>
        <h2 id="contact-h" className="m-0 max-w-[14em] font-display text-[clamp(34px,5.2vw,68px)] font-bold leading-[1.04] tracking-[-0.025em]">
          Have a problem worth solving? Let's build it.
        </h2>

        <div role="group" aria-label="What do you need?" className="flex max-w-[760px] flex-wrap justify-center gap-2.5">
          {contactNeeds.map((n, i) => (
            <button
              key={n}
              type="button"
              aria-pressed={need === i}
              onClick={() => setNeed(i)}
              className={cn(
                'min-h-[46px] rounded-full border px-5 text-[15px] font-medium transition-colors',
                need === i ? 'border-signal bg-signal/15 text-snow' : 'border-white/25 bg-white/[0.03] text-mist hover:text-snow',
              )}
            >
              {n}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={mailto}
            className="group inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-gradient-to-br from-royal to-signal px-7 text-base font-bold text-ink-950 transition-transform hover:scale-[1.03] hover:text-ink-950"
          >
            Email me about this
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-white/30 px-6 text-[15px] text-snow transition-colors hover:border-signal"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy email address'}
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-x-7 gap-y-3 pt-4 text-[15px] text-haze">
          <a href={`tel:${siteData.phone.replace(/-/g, '')}`} className="text-mist hover:text-snow">{siteData.phone.replace(/-/g, ' ')}</a>
          <span>{siteData.location.replace(', Zambia', '')}</span>
          <a href={siteData.social.linkedin} target="_blank" rel="noreferrer" className="text-signal-light hover:text-signal-pale">LinkedIn</a>
          <a href={siteData.social.github} target="_blank" rel="noreferrer" className="text-signal-light hover:text-signal-pale">GitHub</a>
        </div>
      </div>
    </section>
  );
};
