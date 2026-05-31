import { content } from '@/data/content';
import { useBooking } from '@/context/BookingContext';
import { Section, Container } from '@/components/ui/Section';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';

export function Treatments() {
  const { treatments } = content;
  const { requestBooking } = useBooking();

  return (
    <Section id="treatments" divider label="Treatments">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>{treatments.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-section">{treatments.heading}</h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
              {treatments.intro}
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {treatments.items.map((item, i) => (
            <Reveal
              key={item.title}
              as="li"
              delay={(i % 3) * 80}
              className={`group flex flex-col rounded-card border border-hairline bg-surface p-8 transition-colors duration-500 ease-calm hover:bg-canvas lg:col-span-2 ${
                i === 3 ? 'lg:col-start-2' : ''
              }`}
            >
              <span className="font-display text-2xl text-clay/80">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-xl text-forest">{item.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                {item.description}
              </p>
              <div className="mt-auto pt-6">
                <span className="block h-px w-full bg-hairline transition-colors duration-500 group-hover:bg-clay/40" />
                <p className="mt-4 text-[0.8rem] leading-relaxed text-ink/70">
                  <span className="font-medium uppercase tracking-[0.1em] text-forest">
                    Best for —{' '}
                  </span>
                  {item.bestFor}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm italic leading-relaxed text-muted">
            {treatments.note}
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button variant="primary" withArrow onClick={requestBooking}>
              {treatments.ctaPrimary}
            </Button>
            <Button variant="link" onClick={requestBooking}>
              {treatments.ctaSecondary}
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
