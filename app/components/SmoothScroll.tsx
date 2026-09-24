'use client';
import { ReactLenis } from 'lenis/react';
import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const onRefresh = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) document.fonts.ready.then(onRefresh);
    return () => {};
  }, []);
  useEffect(() => {
    const ticker = (time: number) => ScrollTrigger.update();
    gsap.ticker.add(ticker);
    return () => gsap.ticker.remove(ticker);
  }, []);
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.4, smoothWheel: true, gestureOrientation: 'vertical' }}>
      {children}
    </ReactLenis>
  );
}
