import { content } from '@/data/content';
import { Section, Container } from '@/components/ui/Section';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';

export function Testimonials() {
  const { testimonials } = content;

  return (
    <Section id="testimonials" divider label="Client experience">
      <Container>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <Eyebrow>{testimonials.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-section">{testimonials.heading}</h2>
          </Reveal>

          {testimonials.isPlaceholder && (
            <span
              className="rounded-full border border-clay/40 bg-clay/10 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-clay"
              title={testimonials.placeholderNote}
            >
              Sample content
            </span>
          )}
        </div>

        {testimonials.isPlaceholder && (
          <p className="mt-4 max-w-prose text-sm italic text-muted">
            {testimonials.placeholderNote}
          </p>
        )}

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {testimonials.items.map((t, i) => (
            <Reveal
              as="figure"
              key={i}
              delay={i * 100}
              className="rounded-card border border-hairline bg-surface p-8 lg:p-10"
            >
              <span aria-hidden="true" className="font-display text-5xl leading-none text-clay/40">
                “
              </span>
              <blockquote className="-mt-3">
                <p className="font-display text-xl leading-relaxed text-forest">{t.quote}</p>
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-eyebrow text-muted">
                {t.attribution}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
