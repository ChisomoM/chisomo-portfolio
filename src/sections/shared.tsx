import React from 'react';
import { cn } from '../lib/utils';

export const Eyebrow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={cn('mb-3 text-sm font-semibold text-signal', className)}>{children}</div>
);

export const SectionTitle: React.FC<{ id: string; children: React.ReactNode; className?: string }> = ({ id, children, className }) => (
  <h2
    id={id}
    className={cn(
      'm-0 font-display text-[clamp(32px,4vw,50px)] font-bold leading-[1.08] tracking-[-0.02em]',
      className,
    )}
  >
    {children}
  </h2>
);

export const Page: React.FC<React.HTMLAttributes<HTMLElement> & { as?: 'section' | 'div' }> = ({
  as: Tag = 'section',
  className,
  ...rest
}) => <Tag className={cn('mx-auto max-w-page px-5 md:px-8', className)} {...rest} />;
