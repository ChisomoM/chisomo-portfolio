import React from 'react';
import { motion } from 'framer-motion';
import { ContactForm } from '../components/domain/ContactForm';
import { ContactDetails } from '../sections/Contact/ContactSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Waves } from '../components/visual/Waves';
import { Reveal, ease } from '../motion';
import { Eyebrow } from '../sections/shared';

export const ContactPage: React.FC = () => {
  useDocumentTitle('Contact');
  return (
    <section aria-labelledby="contact-page-h" className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(900px 600px at 50% 110%, rgba(45,91,255,0.4), transparent 70%)' }} />
      <Waves intensity={0.45} />
      <div className="relative mx-auto flex max-w-page flex-col items-center gap-8 px-5 pb-20 pt-32 text-center md:px-8 md:pt-44">
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: ease.out, delay: 0.1 }}
        >
          <Eyebrow className="mb-4">Contact</Eyebrow>
          <h1 id="contact-page-h" className="m-0 max-w-[13em] font-display text-[clamp(38px,6vw,76px)] font-bold leading-[1.02] tracking-[-0.03em] outline-none">
            Let's build something that works.
          </h1>
          <p className="m-0 mt-5 max-w-[30em] text-[17px] text-mist md:text-[19px]">
            Tell me what you need. Your message comes straight to my inbox, and I usually reply within a day or two.
          </p>
        </motion.div>
        <ContactForm />
        <Reveal delay={0.3}>
          <ContactDetails />
        </Reveal>
      </div>
    </section>
  );
};
