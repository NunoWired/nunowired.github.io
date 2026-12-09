import { motion, useAnimationControls, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
}

// One single, gentle reveal for every section: fade in once, rising
// 24px over ~0.6s when the element enters the viewport. Nothing is
// tied to scroll position and nothing slides sideways.
export default function MotionReveal({ children, delay = 0, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.15 });

  useEffect(() => {
    if (reduceMotion) {
      controls.set({ opacity: 1, x: 0, y: 0 });
      return;
    }
    if (!inView) {
      controls.set({ opacity: 0, x: 0, y: 24 });
      return;
    }
    void controls.start({
      opacity: 1, x: 0, y: 0,
      transition: { duration: 0.6, delay, ease: 'easeOut' }
    });
  }, [controls, delay, inView, reduceMotion]);

  return (
    <motion.div ref={ref} className={className} initial={false} animate={controls}>
      {children}
    </motion.div>
  );
}
