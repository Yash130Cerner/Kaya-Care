import { content } from '@/data/content';
import { useBooking } from '@/context/BookingContext';
import { Container } from '@/components/ui/Section';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';

export function BookingCTA() {
  const { bookingCta, booking } = content;
  const { requestBooking } = useBooking();

  return (
    <section aria-label="Book a session" className="bg-forest-deep text-ivory-mist">
      <Container className="py-section">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Eyebrow tone="text-clay">{bookingCta.eyebrow}</Eyebrow>
          </div>
          <h2 className="mt-6 text-section text-ivory-mist">{bookingCta.heading}</h2>
          <p className="mx-auto mt-6 max-w-prose text-[1.05rem] leading-relaxed text-ivory-mist/75">
            {bookingCta.body}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            {/* Inverted button on the dark section. The `!` wins the Tailwind
                conflict with the primary variant's bg-forest/text-ivory-mist
                (which would otherwise render cream-on-cream = invisible text). */}
            <Button
              variant="primary"
              size="lg"
              withArrow
              onClick={requestBooking}
              className="!bg-ivory-mist !text-forest hover:!bg-white"
            >
              {bookingCta.primaryCta}
            </Button>
            <a
              href={bookingCta.secondaryHref}
              className="group inline-flex items-center gap-2 text-sm uppercase tracking-[0.04em] text-ivory-mist/80 transition-colors hover:text-ivory-mist"
            >
              {bookingCta.secondaryCta}
              <span className="transition-transform duration-300 ease-calm group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </a>
          </div>

          <p className="mt-10 text-xs uppercase tracking-eyebrow text-ivory-mist/55">
            {booking.directBillingNote}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
