import { content } from '@/data/content';
import { Section, Container } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function Positioning() {
  return (
    <Section label="Positioning" spacing="tight">
      <Container>
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="font-display text-display leading-snug text-forest">
            {content.positioning.text}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
