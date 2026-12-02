import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { Backdrop } from '../visual/Backdrop';
import { Intro, SmoothScroll, useLenis } from '../../motion';

export interface AppShellProps {
  children?: React.ReactNode;
}

const HOME_SECTIONS = ['help', 'projects', 'leadership', 'contact'];

/** Resets scroll on navigation, honours #hash targets, and moves focus to the new page's heading. */
const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  const first = useRef(true);
  const prevPath = useRef(pathname);

  useLayoutEffect(() => {
    const changedPage = prevPath.current !== pathname;
    prevPath.current = pathname;
    if (hash) {
      const id = hash.slice(1);
      // Arriving from another page: jump straight there (the page transition covers it).
      // Same page: glide there. The new page may still be swapping in, so wait until the
      // target exists and the document is tall enough to reach it.
      let tries = 0;
      let t = 0;
      const go = () => {
        const el = document.getElementById(id);
        const y = el ? el.getBoundingClientRect().top + window.scrollY - 72 : 0;
        const reachable = document.documentElement.scrollHeight - window.innerHeight >= y;
        if ((!el || !reachable) && tries++ < 40) {
          t = window.setTimeout(go, 50);
          return;
        }
        if (!el) return;
        if (lenis) {
          lenis.resize();
          lenis.scrollTo(y, { immediate: changedPage, force: true });
        } else window.scrollTo({ top: y, behavior: changedPage ? 'auto' : 'smooth' });
      };
      t = window.setTimeout(go, changedPage ? 60 : 0);
      return () => clearTimeout(t);
    }
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname, hash, lenis]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) return;
    const h1 = document.querySelector<HTMLElement>('main h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      h1.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

  return null;
};

export const AppShell: React.FC<AppShellProps> = () => {
  const { pathname } = useLocation();
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection(pathname.startsWith('/contact') ? 'contact' : pathname.startsWith('/projects') ? 'projects' : '');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    const t = setTimeout(() => {
      HOME_SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 0);
    return () => {
      clearTimeout(t);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <SmoothScroll>
      <Intro>
        <div id="top" className="relative min-h-screen font-body text-snow antialiased">
          <Backdrop />
          <ScrollManager />
          <Header activeSection={activeSection} />
          <main>
            <Outlet />
          </main>
          <Footer />
        </div>
      </Intro>
    </SmoothScroll>
  );
};
