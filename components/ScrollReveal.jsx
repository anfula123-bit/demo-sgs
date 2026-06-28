'use client';

/**
 * ScrollReveal.jsx
 * Reusable wrapper that animates children into view using IntersectionObserver.
 * Supports: fade-up, fade-left, fade-right animations with configurable delay.
 */

import { useEffect, useRef } from 'react';

export default function ScrollReveal({
  children,
  direction = 'up',   // 'up' | 'left' | 'right'
  delay = 0,
  threshold = 0.15,
  className = '',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const classMap = {
      up:    'reveal',
      left:  'reveal-left',
      right: 'reveal-right',
    };

    el.classList.add(classMap[direction] || 'reveal');

    if (delay) {
      el.style.transitionDelay = `${delay}s`;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el); // Animate only once
        }
      },
      { threshold },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [direction, delay, threshold]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
