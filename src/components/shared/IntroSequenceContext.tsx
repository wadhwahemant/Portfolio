"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface IntroSequenceContextValue {
  heroRevealReady: boolean;
  triggerHeroReveal: () => void;
}

const IntroSequenceContext = createContext<IntroSequenceContextValue>({
  heroRevealReady: false,
  triggerHeroReveal: () => {},
});

export function useIntroSequence() {
  return useContext(IntroSequenceContext);
}

export function IntroSequenceProvider({ children }: { children: ReactNode }) {
  const [heroRevealReady, setHeroRevealReady] = useState(false);

  const triggerHeroReveal = useCallback(() => {
    setHeroRevealReady(true);
  }, []);

  return (
    <IntroSequenceContext.Provider
      value={{ heroRevealReady, triggerHeroReveal }}
    >
      {children}
    </IntroSequenceContext.Provider>
  );
}
