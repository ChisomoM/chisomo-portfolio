import React from 'react';
import { siteData } from '../../data/site';

export const Footer: React.FC = () => (
  <footer className="border-t border-white/10">
    <div className="mx-auto flex max-w-page flex-wrap justify-between gap-3 px-5 py-6 text-[13px] text-dim md:px-8">
      <span>© {new Date().getFullYear()} {siteData.name}</span>
      <span>Designed and built in Lusaka</span>
    </div>
  </footer>
);
