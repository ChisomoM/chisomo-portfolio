// One source of truth for motion. Tuned to feel like samuelkaoma.dev: fast start, long soft settle.
export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

export const dur = {
  fast: 0.2,
  base: 0.6,
  slow: 1.2,
};

export const stagger = 0.08;
export const rise = 24;
