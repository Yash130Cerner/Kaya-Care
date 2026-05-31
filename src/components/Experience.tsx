import { content } from '@/data/content';
import { Section, Container } from '@/components/ui/Section';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';

export function Experience() {
  const { experience } = content;

  return (
    <Section id="experience" divider label="Experience and credibility">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>{experience.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-section">{experience.heading}</h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
              {experience.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-hairline bg-hairline md:grid-cols-3">
          {experience.environments.map((env, i) => (
            <Reveal
              key={env.name}
              delay={i * 90}
              className="bg-surface p-8 lg:p-10"
            >
              <h3 className="font-display text-xl text-forest">{env.name}</h3>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">{env.detail}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
