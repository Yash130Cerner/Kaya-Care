import { Fragment } from 'react';
import { content } from '@/data/content';
import { Section, Container } from '@/components/ui/Section';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { ImageFrame } from '@/components/ui/ImageFrame';

export function About() {
  const { about } = content;

  return (
    <Section id="about" tone="bg-stone/40" divider label="About Nishit Shah">
      <Container>
        {/* Intro */}
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-section">{about.heading}</h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">{about.intro}</p>
          </Reveal>
        </div>

        {/* Story + portrait */}
        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Portrait + pull-quote */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <ImageFrame image={about.portrait} className="aspect-[4/5] w-full shadow-soft" />
            </Reveal>
            <Reveal delay={120}>
              <blockquote className="mt-8 border-l-2 border-clay/50 pl-6">
                <p className="font-display text-xl italic leading-relaxed text-forest">
                  “{about.pullQuote}”
                </p>
              </blockquote>
            </Reveal>
          </div>

          {/* Three acts */}
          <ol className="space-y-12">
            {about.acts.map((act, i) => (
              <Reveal as="li" key={act.heading} delay={i * 90}>
                <p className="flex flex-wrap items-center gap-x-2.5 text-xs font-medium uppercase tracking-eyebrow text-clay">
                  {act.caption.map((part, ci) => (
                    <Fragment key={part}>
                      {ci > 0 && (
                        <span aria-hidden="true" className="h-2.5 w-px bg-clay/40" />
                      )}
                      <span>{part}</span>
                    </Fragment>
                  ))}
                </p>
                <h3 className="mt-3 font-display text-2xl text-forest">{act.heading}</h3>
                <p className="mt-4 max-w-prose text-[1.05rem] leading-relaxed text-muted">
                  {act.body}
                </p>
                {i < about.acts.length - 1 && (
                  <span className="mt-12 block h-px w-16 bg-hairline" aria-hidden="true" />
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
