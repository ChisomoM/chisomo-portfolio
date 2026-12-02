import { createContext, useContext } from 'react';
import type Lenis from 'lenis';

export const LenisContext = createContext<Lenis | null>(null);
/** The active Lenis instance, or null on touch devices / reduced motion. */
export const useLenis = () => useContext(LenisContext);

export const IntroContext = createContext(true);
/** True once the intro has finished (or was skipped). Hero entrance waits for it. */
export const useIntroDone = () => useContext(IntroContext);
