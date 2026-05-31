import { useEffect, useState } from 'react';
import { content } from '@/data/content';
import { useBooking } from '@/context/BookingContext';
import { Button } from '@/components/ui/Button';

export function Header() {
  const { brand, nav } = content;
  const { requestBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const headerTone = scrolled
    ? 'bg-canvas/85 backdrop-blur-md border-hairline'
    : 'bg-transparent border-transparent';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ease-calm ${headerTone}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-btn focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory-mist"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        {/* Wordmark + monogram */}
        <a href="#top" className="group flex items-center gap-3" aria-label={`${brand.name} — home`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-forest font-display text-sm italic text-ivory-mist">
            {brand.monogram}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base text-forest">
              {brand.shortName}
            </span>
            <span className="block text-[0.62rem] uppercase tracking-eyebrow text-muted">
              {brand.tagline}
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm text-ink/80 transition-colors hover:text-forest"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-clay transition-all duration-300 ease-calm group-hover:w-full" />
            </a>
          ))}
          <Button variant="primary" size="md" onClick={requestBooking}>
            {nav.cta}
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-btn text-forest lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span
              className={`absolute left-0 block h-px w-6 bg-current transition-all duration-300 ${
                menuOpen ? 'top-2 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-2 block h-px w-6 bg-current transition-all duration-300 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-6 bg-current transition-all duration-300 ${
                menuOpen ? 'top-2 -rotate-45' : 'top-4'
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-hairline bg-canvas/95 backdrop-blur-md transition-[max-height,opacity] duration-500 ease-calm lg:hidden ${
          menuOpen ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-6 py-5">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-hairline/60 py-3 font-display text-xl text-forest"
            >
              {link.label}
            </a>
          ))}
          <Button
            variant="primary"
            size="lg"
            className="mt-4 w-full"
            onClick={() => {
              setMenuOpen(false);
              requestBooking();
            }}
          >
            {nav.cta}
          </Button>
        </nav>
      </div>
    </header>
  );
}
