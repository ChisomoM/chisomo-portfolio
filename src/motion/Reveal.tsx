import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { dur, ease, rise, stagger as staggerStep } from './tokens';

type RevealProps = HTMLMotionProps<'div'> & { delay?: number; y?: number };

/** Fades and rises once, as soon as it is a little way into the viewport. */
export const Reveal: React.FC<RevealProps> = ({ delay = 0, y = rise, children, ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some', margin: '0px 0px -12% 0px' }}
    transition={{ duration: dur.base, ease: ease.out, delay }}
    {...rest}
  >
    {children}
  </motion.div>
);

const container = (delay: number, step: number) => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

const item = {
  hidden: { opacity: 0, y: rise },
  show: { opacity: 1, y: 0, transition: { duration: dur.base, ease: ease.out } },
};

type StaggerProps = HTMLMotionProps<'div'> & { delay?: number; step?: number; as?: 'div' | 'ul' | 'ol' };

/** Children wrapped in <StaggerItem> reveal one after another. */
export const Stagger: React.FC<StaggerProps> = ({ delay = 0, step = staggerStep, as = 'div', children, ...rest }) => {
  const Comp = (as === 'ul' ? motion.ul : as === 'ol' ? motion.ol : motion.div) as typeof motion.div;
  return (
    <Comp variants={container(delay, step)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 'some', margin: '0px 0px -10% 0px' }} {...rest}>
      {children}
    </Comp>
  );
};

type StaggerItemProps = HTMLMotionProps<'div'> & { as?: 'div' | 'li' };

export const StaggerItem: React.FC<StaggerItemProps> = ({ as = 'div', children, ...rest }) => {
  const Comp = (as === 'li' ? motion.li : motion.div) as typeof motion.div;
  return (
    <Comp variants={item} {...rest}>
      {children}
    </Comp>
  );
};
