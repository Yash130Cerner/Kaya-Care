import { content } from '@/data/content';
import { Container } from '@/components/ui/Section';
import { Eyebrow, Reveal } from '@/components/ui/Reveal';
import { ImageFrame } from '@/components/ui/ImageFrame';

export function Championship() {
  const { championship } = content.experience;

  return (
    <section aria-label="The craft" className="bg-forest text-ivory-mist">
      <Container className="py-section">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <ImageFrame
              image={championship.image}
              className="aspect-[5/4] w-full shadow-soft-lg"
            />
          </Reveal>

          <Reveal delay={100}>
            <Eyebrow tone="text-clay">{championship.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-section text-ivory-mist">{championship.heading}</h2>
            <p className="mt-6 max-w-prose text-[1.05rem] leading-relaxed text-ivory-mist/75">
              {championship.body}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
