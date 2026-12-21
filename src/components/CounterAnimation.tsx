'use client';

import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { prefersReducedMotion } from '@/lib/motion';

interface CounterAnimationProps {
  end: number;
  /** Duration in seconds. */
  duration?: number;
  suffix?: string;
}

/**
 * Counts up from 0 to `end` the first time it scrolls into view. The server-rendered
 * HTML shows the final value, so the number is correct before scripts load; it is only
 * reset to 0 if it is still below the fold, where the reset can't be seen.
 */
export default function CounterAnimation({ end, duration = 2, suffix = '' }: CounterAnimationProps) {
  const [count, setCount] = useState(end);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const { ref, inView } = useInView<HTMLSpanElement>();

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    if (node.getBoundingClientRect().top > window.innerHeight) {
      setCount(0);
      setShouldAnimate(true);
    }
  }, [ref]);

  useEffect(() => {
    if (!inView || !shouldAnimate) return;

    let startTime: number | undefined;
    let frame = 0;

    const step = (timestamp: number) => {
      startTime ??= timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - (1 - progress) ** 3;

      setCount(Math.round(end * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, shouldAnimate, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
