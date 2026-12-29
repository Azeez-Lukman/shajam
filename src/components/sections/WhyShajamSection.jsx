import {
  Grid2x2,
  MessageCircle,
  PhoneCall,
  SlidersHorizontal,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';

const pillars = [
  {
    number: '01',
    icon: Grid2x2,
    title: 'Variety',
    description: 'Multiple product categories in one place.',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Flexibility',
    description: 'New and fairly used options.',
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'Convenience',
    description: 'Direct communication with the business.',
  },
  {
    number: '04',
    icon: PhoneCall,
    title: 'Accessibility',
    description: 'Easy enquiries through WhatsApp and telephone.',
  },
];

export function WhyShajamSection() {
  return (
    <section
      id="why-dogare"
      className="border-b border-white/10 bg-surface py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Why Dogare"
          title="Why Make Dogare Your First Stop?"
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ number, icon: Icon, title, description }) => (
            <article
              key={title}
              className="group flex flex-col rounded-2xl border border-white/8 bg-navy p-6 transition-colors duration-200 hover:border-gold/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface text-gold transition-colors group-hover:border-gold/40">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-sm font-bold tracking-wider text-cyan/80">
                  {number}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate sm:text-[15px]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
