import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteData } from '../../data/site';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';

export interface HeaderProps {
  activeSection?: string;
}

const navLinks = [
  { to: '/#help', id: 'help', label: 'Services' },
  { to: '/#projects', id: 'projects', label: 'Projects' },
  { to: '/#leadership', id: 'leadership', label: 'Leadership' },
  { to: '/contact', id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // Page transitions only when the page actually changes; in-page anchors just scroll.
  const vt = (to: string) => !(pathname === '/' && to.startsWith('/#'));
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
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300 [view-transition-name:site-header]',
        scrolled || open ? 'border-b border-white/10 bg-ink-950/85 backdrop-blur-lg' : 'bg-transparent',
      )}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 py-4 md:px-8 md:py-5">
        <Link to="/" viewTransition className="flex items-center gap-3 text-snow hover:text-snow">
          <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-gradient-to-br from-royal to-signal font-display text-[15px] font-extrabold text-ink-950">
            {siteData.initials}
          </span>
          <span className="font-display text-base font-bold">{siteData.name}</span>
        </Link>

        <div className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 text-sm md:flex">
          {navLinks.slice(0, 3).map((l) => (
            <Link
              key={l.id}
              to={l.to}
              viewTransition={vt(l.to)}
              aria-current={activeSection === l.id ? 'true' : undefined}
              className={cn(
                'relative isolate rounded-full px-4 py-2.5 transition-colors',
                activeSection === l.id ? 'text-snow' : 'text-mist hover:text-snow',
              )}
            >
              {activeSection === l.id && (
                <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            viewTransition
            className="hidden min-h-[44px] items-center rounded-full bg-snow px-5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03] hover:text-ink-950 active:scale-[0.97] md:inline-flex"
          >
            Let's talk
          </Link>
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
                <Link
                  key={l.id}
                  to={l.to}
                  viewTransition={vt(l.to)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'px-5 py-4',
                    i < navLinks.length - 1 && 'border-b border-white/10',
                    l.id === 'contact' ? 'font-semibold text-signal-light' : 'text-snow',
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
