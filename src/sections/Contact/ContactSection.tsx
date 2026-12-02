import React from 'react';
import { ContactForm } from '../../components/domain/ContactForm';
import { siteData } from '../../data/site';
import { Reveal } from '../../motion';
import { Eyebrow } from '../shared';

export const ContactDetails: React.FC = () => (
  <div className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[15px] text-haze">
    <a href={`tel:${siteData.phone.replace(/-/g, '')}`} className="text-mist hover:text-snow">{siteData.phone.replace(/-/g, ' ')}</a>
    <span>{siteData.location.replace(', Zambia', '')}</span>
    <a href={siteData.social.linkedin} target="_blank" rel="noreferrer" className="text-signal-light hover:text-signal-pale">LinkedIn</a>
    <a href={siteData.social.github} target="_blank" rel="noreferrer" className="text-signal-light hover:text-signal-pale">GitHub</a>
  </div>
);

/** Contact block at the end of Home. The /contact page reuses the same form. */
export const ContactSection: React.FC = () => (
  <section id="contact" aria-labelledby="contact-h" className="relative scroll-mt-20 overflow-hidden border-t border-white/10">
    <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(900px 500px at 50% 120%, rgba(45,91,255,0.35), transparent 70%)' }} />
    <div className="relative mx-auto flex max-w-page flex-col items-center gap-8 px-5 pb-16 pt-16 text-center md:px-8 md:pb-[88px] md:pt-[104px]">
      <Reveal className="flex flex-col items-center">
        <Eyebrow className="mb-4">Start a conversation</Eyebrow>
        <h2 id="contact-h" className="m-0 max-w-[14em] font-display text-[clamp(34px,5.2vw,68px)] font-bold leading-[1.04] tracking-[-0.025em]">
          Have a problem worth solving? Let's build it.
        </h2>
      </Reveal>
      <ContactForm />
      <Reveal delay={0.2}>
        <ContactDetails />
      </Reveal>
    </div>
  </section>
);
