import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'link';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-sans font-medium uppercase tracking-[0.04em] rounded-btn transition-all duration-300 ease-calm focus-visible:outline-2 focus-visible:outline-offset-[3px] disabled:opacity-60 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  // Forest on ivory — high contrast, AA/AAA safe.
  primary:
    'bg-forest text-ivory-mist hover:bg-forest-deep shadow-soft hover:shadow-soft-lg [&_.arrow]:hover:translate-x-1',
  // Hairline outline — quiet secondary action.
  secondary:
    'border border-forest/35 text-forest hover:border-forest hover:bg-forest/[0.04] [&_.arrow]:hover:translate-x-1',
  // Text link with a drawing underline.
  link: 'text-forest hover:text-clay px-0 tracking-[0.02em] [&_.line]:hover:w-full [&_.arrow]:hover:translate-x-1',
};

const sizes: Record<Size, string> = {
  md: 'text-[0.78rem] px-6 py-3',
  lg: 'text-[0.82rem] px-8 py-4',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type ButtonAsAnchor = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const Arrow = () => (
  <span
    className="arrow inline-block transition-transform duration-300 ease-calm"
    aria-hidden="true"
  >
    →
  </span>
);

export function Button({
  variant = 'primary',
  size = 'md',
  withArrow = false,
  children,
  className = '',
  ...rest
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${variant === 'link' ? '' : sizes[size]} ${className}`;

  const inner = (
    <>
      {variant === 'link' ? (
        <span className="relative">
          {children}
          <span className="line absolute -bottom-1 left-0 h-px w-0 bg-clay transition-all duration-300 ease-calm" />
        </span>
      ) : (
        children
      )}
      {withArrow && <Arrow />}
    </>
  );

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  );
}
