import { serviceCategories } from '../../data/services';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { CategorySlider } from '../sliders/CategorySlider';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-white/10 bg-navy py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Services"
            title="Six Categories. Endless Possibilities."
            description="Browse each collection independently below and reach out on WhatsApp about anything that catches your eye. Guide starting prices vary by item, model, and condition (new or fairly used)."
          />

          {/* Quick Category Jump Pills */}
          <nav aria-label="Jump to category" className="flex flex-wrap gap-2">
            {serviceCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 bg-surface px-3.5 py-1.5 text-xs font-semibold text-slate transition-colors hover:border-gold hover:text-gold"
              >
                <span className="text-cyan">{cat.number}</span>
                <span>{cat.name}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 space-y-10 lg:space-y-12">
          {serviceCategories.map((category) => (
            <CategorySlider key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
}
