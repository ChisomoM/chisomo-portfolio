import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteData } from '../../data/site';
import { navLinks } from '../../data/portfolio';
import { cn } from '../../lib/utils';

export interface HeaderProps {
  activeSection?: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open ? 'border-b border-white/10 bg-ink-950/85 backdrop-blur-lg' : 'bg-transparent',
      )}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-5">
        <a href="#top" className="flex items-center gap-3 text-snow hover:text-snow">
          <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-gradient-to-br from-royal to-signal font-display text-[15px] font-extrabold text-ink-950">
            {siteData.initials}
          </span>
          <span className="font-display text-base font-bold">{siteData.name}</span>
        </a>

        <div className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 text-sm md:flex">
          {navLinks.slice(0, 3).map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                'rounded-full px-4 py-2.5 transition-colors',
                activeSection === l.href.slice(1) ? 'bg-white/10 text-snow' : 'text-mist hover:text-snow',
              )}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden min-h-[44px] items-center rounded-full bg-snow px-5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03] hover:text-ink-950 md:inline-flex"
          >
            Let's talk
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-snow md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden px-5 md:hidden"
          >
            <div className="mb-4 flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-ink-850">
              {navLinks.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'px-5 py-4',
                    i < navLinks.length - 1 && 'border-b border-white/10',
                    l.href === '#contact' ? 'font-semibold text-signal-light' : 'text-snow',
                  )}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
