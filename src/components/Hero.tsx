import { Fragment } from 'react';
import { content } from '@/data/content';
import { useBooking } from '@/context/BookingContext';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Reveal';
import { ImageFrame } from '@/components/ui/ImageFrame';

export function Hero() {
  const { hero } = content;
  const { requestBooking } = useBooking();

  return (
    <div id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-40">
      {/* Soft warm light, top-left — depth without darkness */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FBF8F2 0%, rgba(251,248,242,0) 70%)' }}
      />

      <div className="mx-auto grid max-w-content items-center gap-12 px-6 pb-section sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12">
        {/* Copy */}
        <div className="relative z-10 max-w-xl">
          <div className="animate-fade-up" style={{ animationDelay: '0.05s' }}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </div>

          <h1
            className="mt-6 animate-fade-up text-hero text-forest"
            style={{ animationDelay: '0.15s' }}
          >
            {hero.headline}
          </h1>

          <p
            className="mt-6 max-w-prose animate-fade-up text-lg leading-relaxed text-muted"
            style={{ animationDelay: '0.3s' }}
          >
            {hero.subheading}
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-wrap items-center gap-x-7 gap-y-4"
            style={{ animationDelay: '0.45s' }}
          >
            <Button variant="primary" size="lg" withArrow onClick={requestBooking}>
              {hero.primaryCta}
            </Button>
            <Button variant="link" href={hero.secondaryHref}>
              {hero.secondaryCta}
            </Button>
          </div>

          <p
            className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-5 gap-y-1 text-xs uppercase tracking-eyebrow text-muted"
            style={{ animationDelay: '0.6s' }}
          >
            {hero.trustLine.map((item, i) => (
              <Fragment key={item}>
                {i > 0 && (
                  <span aria-hidden="true" className="hidden h-3 w-px bg-hairline sm:inline-block" />
                )}
                <span>{item}</span>
              </Fragment>
            ))}
          </p>
        </div>

        {/* Image */}
        <div className="animate-fade-in" style={{ animationDelay: '0.35s' }}>
          <div className="relative">
            <ImageFrame
              image={hero.image}
              priority
              className="aspect-[4/5] w-full shadow-soft-lg sm:aspect-[3/4] lg:aspect-[4/5]"
            />
            {/* Decorative hairline frame, offset — an editorial luxury detail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 -z-10 hidden h-full w-full rounded-card border border-hairline lg:block"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
