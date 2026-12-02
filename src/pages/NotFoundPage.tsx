import React from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Reveal } from '../motion';

export const NotFoundPage: React.FC = () => {
  useDocumentTitle('Page not found');
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-page flex-col items-center justify-center gap-6 px-5 text-center">
      <Reveal className="flex flex-col items-center gap-6">
        <span className="font-display text-[120px] font-extrabold leading-none text-white/10">404</span>
        <h1 className="m-0 font-display text-3xl font-bold outline-none">This page doesn't exist.</h1>
        <Link to="/" viewTransition className="inline-flex min-h-[52px] items-center rounded-full bg-snow px-7 font-semibold text-ink-950 hover:text-ink-950">
          Back home
        </Link>
      </Reveal>
    </section>
  );
};
