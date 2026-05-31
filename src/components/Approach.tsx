import { content } from '@/data/content';
import { Section, Container } from '@/components/ui/Section';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { ImageFrame } from '@/components/ui/ImageFrame';

export function Approach() {
  const { approach } = content;

  return (
    <Section id="approach" tone="bg-stone/40" divider label="Approach">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <ImageFrame
              image={approach.image}
              className="aspect-[5/6] w-full max-w-lg shadow-soft"
            />
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>{approach.eyebrow}</Eyebrow>
              <h2 className="mt-5 text-section">{approach.heading}</h2>
            </Reveal>

            <div className="mt-7 space-y-5">
              {approach.body.map((para, i) => (
                <Reveal key={i} delay={i * 90}>
                  <p className="max-w-prose text-[1.05rem] leading-relaxed text-muted">
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
