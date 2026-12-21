'use client';

import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

interface TypingEffectProps {
  texts: readonly string[];
  /** Milliseconds per typed character; deleting runs at twice this speed. */
  typeSpeed?: number;
  /** Milliseconds to hold a fully typed phrase before deleting it. */
  pause?: number;
}

/**
 * Cycles through phrases like a terminal. It starts with the first phrase fully
 * typed, so the line is never empty while the page loads.
 */
export default function TypingEffect({ texts, typeSpeed = 80, pause = 2500 }: TypingEffectProps) {
  const [textIndex, setTextIndex] = useState(0);
  const [length, setLength] = useState(texts[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const isFullyTyped = !isDeleting && length === texts[textIndex].length;
    const delay = isFullyTyped ? pause : isDeleting ? typeSpeed / 2 : typeSpeed;

    const timeout = window.setTimeout(() => {
      if (isFullyTyped) {
        setIsDeleting(true);
      } else if (isDeleting && length === 0) {
        setIsDeleting(false);
        setTextIndex((index) => (index + 1) % texts.length);
      } else {
        setLength((current) => current + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isDeleting, length, pause, textIndex, texts, typeSpeed]);

  return (
    <>
      {/* Screen readers get one stable phrase instead of every keystroke. */}
      <span className="sr-only">{texts[0]}</span>
      <span aria-hidden="true">
        {texts[textIndex].slice(0, length)}
        <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-current motion-safe:animate-blink" />
      </span>
    </>
  );
}
