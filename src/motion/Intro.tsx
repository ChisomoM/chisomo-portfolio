import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ease } from './tokens';
import { siteData } from '../data/site';

import { IntroContext } from './context';

const KEY = 'cm-intro-seen';

function shouldPlay() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.location.pathname !== '/') return false;
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return false;
  }
}

/** First visit per session: the CM monogram draws itself, then the curtain lifts (under a second). */
export const Intro: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [play] = useState(shouldPlay);
  const [visible, setVisible] = useState(play);
  const [done, setDone] = useState(!play);

  useEffect(() => {
    if (!play) return;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* private mode: just play once per load */
    }
    const t = setTimeout(() => setVisible(false), 900);
    return () => clearTimeout(t);
  }, [play]);

  return (
    <IntroContext.Provider value={done}>
      {children}
      <AnimatePresence onExitComplete={() => setDone(true)}>
        {visible && (
          <motion.div
            key="intro"
            aria-hidden="true"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.7, ease: ease.inOut }}
          >
            <div className="flex flex-col items-center gap-4">
              <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
                <motion.rect
                  x="2" y="2" width="84" height="84" rx="22"
                  stroke="url(#intro-grad)" strokeWidth="2.5"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, ease: ease.out }}
                />
                <motion.text
                  x="44" y="54" textAnchor="middle" fill="#F2F5FF"
                  className="font-display" fontSize="28" fontWeight="800"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.3 }}
                >
                  {siteData.initials}
                </motion.text>
                <defs>
                  <linearGradient id="intro-grad" x1="0" y1="0" x2="88" y2="88">
                    <stop stopColor="#2D5BFF" />
                    <stop offset="1" stopColor="#38C8F0" />
                  </linearGradient>
                </defs>
              </svg>
              <motion.span
                className="font-display text-sm font-semibold tracking-[0.2em] text-haze"
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4, ease: ease.out }}
              >
                {siteData.name.toUpperCase()}
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  );
};
