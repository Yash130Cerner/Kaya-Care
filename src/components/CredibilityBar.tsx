import { content } from '@/data/content';
import { Container } from '@/components/ui/Section';

export function CredibilityBar() {
  const { items } = content.credibility;

  return (
    <section aria-label="Credentials" className="border-y border-hairline bg-surface">
      <Container className="py-7">
        <ul className="grid grid-cols-2 gap-y-6 text-center sm:grid-cols-3 lg:grid-cols-5">
          {items.map((item, i) => (
            <li
              key={item.label}
              className="relative flex items-center justify-center px-4 lg:px-6"
            >
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 hidden h-3 w-px -translate-y-1/2 bg-hairline lg:block"
                />
              )}
              <span className="text-[0.78rem] font-medium uppercase tracking-[0.12em] text-muted">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
