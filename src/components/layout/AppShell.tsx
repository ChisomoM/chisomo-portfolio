import React, { useEffect, useState } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

export interface AppShellProps {
  children: React.ReactNode;
}

const SECTIONS = ['help', 'projects', 'leadership', 'contact'];

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-ink-950 font-body text-snow antialiased">
      <Header activeSection={activeSection} />
      <main>{children}</main>
      <Footer />
    </div>
  );
};
