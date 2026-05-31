import { Fragment } from 'react';
import { content } from '@/data/content';
import { useBooking } from '@/context/BookingContext';
import { Container } from '@/components/ui/Section';

export function Footer() {
  const { footer, brand, nav } = content;
  const { requestBooking } = useBooking();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-ivory-mist">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-ivory-mist font-display text-sm italic text-forest">
                {brand.monogram}
              </span>
              <span className="font-display text-lg text-ivory-mist">
                {brand.name}
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ivory-mist/65">{footer.blurb}</p>
          </div>

          {/* Contact (anchor target for "Ask a question") */}
          <div id="contact" className="scroll-mt-28">
            <h2 className="text-xs font-medium uppercase tracking-eyebrow text-clay">
              {footer.contactTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ivory-mist/75">
              <li>
                <a href={`mailto:${footer.email}`} className="transition-colors hover:text-ivory-mist">
                  {footer.email}
                </a>
              </li>
              <li>
                {/* Canadian number - prepend the +1 country code for the tel: link */}
                <a href={`tel:+1${footer.phone.replace(/\D/g, '')}`} className="transition-colors hover:text-ivory-mist">
                  {footer.phone}
                </a>
              </li>
              {/* Public-facing home studio - full street address confirmed OK to show. */}
              <li className="text-ivory-mist/60">{footer.location}</li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h2 className="text-xs font-medium uppercase tracking-eyebrow text-clay">
              {footer.exploreTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ivory-mist/75">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-ivory-mist">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={requestBooking}
                  className="transition-colors hover:text-ivory-mist"
                >
                  {nav.cta}
                </button>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h2 className="text-xs font-medium uppercase tracking-eyebrow text-clay">
              {footer.socialTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ivory-mist/75">
              {/* GET FROM NISHIT: real Instagram / LinkedIn URLs. These hrefs are
                  placeholders ("#") - replace them, or remove this whole "Follow"
                  block if he has no public social profiles. */}
              {footer.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="transition-colors hover:text-ivory-mist"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Registration + disclaimer */}
        <div className="mt-14 border-t border-ivory-mist/15 pt-8">
          <p className="flex flex-wrap items-center gap-x-3 text-xs uppercase tracking-eyebrow text-ivory-mist/60">
            {footer.registration.map((part, i) => (
              <Fragment key={part}>
                {i > 0 && (
                  <span aria-hidden="true" className="h-3 w-px bg-ivory-mist/25" />
                )}
                <span>{part}</span>
              </Fragment>
            ))}
          </p>
          <p className="mt-4 max-w-3xl text-xs leading-relaxed text-ivory-mist/45">
            {footer.disclaimer}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-ivory-mist/50">
              © {year} {footer.copyright}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-6">
              {footer.policies.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    className="text-xs text-ivory-mist/50 transition-colors hover:text-ivory-mist"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </footer>
  );
}
