import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Tailwind background utility, e.g. "bg-stone" or "bg-forest". */
  tone?: string;
  /** Render with a top hairline divider. */
  divider?: boolean;
  /** aria-label for the section landmark. */
  label?: string;
  /** Vertical padding preset. */
  spacing?: 'default' | 'tight';
}

export function Section({
  id,
  children,
  className = '',
  tone = '',
  divider = false,
  label,
  spacing = 'default',
}: SectionProps) {
  const pad = spacing === 'tight' ? 'py-[clamp(2.5rem,5vw,4.5rem)]' : 'py-section';
  return (
    <section
      id={id}
      aria-label={label}
      className={`relative ${pad} ${tone} ${divider ? 'border-t border-hairline' : ''} ${className}`}
    >
      {children}
    </section>
  );
}

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-content px-6 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
