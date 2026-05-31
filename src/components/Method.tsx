import { content } from '@/data/content';
import { Section, Container } from '@/components/ui/Section';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';

export function Method() {
  const { method } = content;

  return (
    <Section id="method" tone="bg-stone/40" divider label="The method">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>{method.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-section">{method.heading}</h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">{method.intro}</p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {method.steps.map((step, i) => (
            <Reveal as="li" key={step.index} delay={i * 90} className="relative">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-4xl text-clay/70">{step.index}</span>
                {/* connector line on desktop */}
                {i < method.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 translate-y-[-0.6rem] bg-hairline lg:block"
                  />
                )}
              </div>
              <h3 className="mt-5 font-display text-xl text-forest">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
