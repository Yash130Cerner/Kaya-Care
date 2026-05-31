import type { ReactNode, ElementType } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

/** Small uppercase, wide-tracked label used above section headings. */
export function Eyebrow({
  children,
  tone = 'text-clay',
  className = '',
}: {
  children: ReactNode;
  tone?: string;
  className?: string;
}) {
  return (
    <p
      className={`text-xs font-medium uppercase tracking-eyebrow ${tone} ${className}`}
    >
      {children}
    </p>
  );
}

/** Wrap any block to fade/slide it in on scroll. `delay` staggers siblings. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useScrollReveal<HTMLDivElement>({ delay });
  const Tag: ElementType = as ?? 'div';
  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
