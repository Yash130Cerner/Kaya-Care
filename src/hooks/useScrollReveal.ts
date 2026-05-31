import { useEffect, useRef } from 'react';

/**
 * Reveals an element on scroll by toggling the `.is-visible` class
 * (see `.reveal` in index.css). Dependency-free, uses IntersectionObserver,
 * and is automatically a no-op under `prefers-reduced-motion`.
 *
 * Usage:
 *   const ref = useScrollReveal<HTMLDivElement>();
 *   <div ref={ref} className="reveal">…</div>
 */
export function useScrollReveal<T extends HTMLElement>(options?: {
  threshold?: number;
  /** Stagger child reveal via transition-delay, in ms. */
  delay?: number;
}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      el.classList.add('is-visible');
      return;
    }

    if (options?.delay) {
      el.style.transitionDelay = `${options.delay}ms`;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: options?.threshold ?? 0.15,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options?.threshold, options?.delay]);

  return ref;
}
