import { Compass, Handshake, MessageSquareText } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';

const steps = [
  {
    number: '01',
    label: 'EXPLORE',
    icon: Compass,
    description: 'Browse our available product categories.',
  },
  {
    number: '02',
    label: 'ENQUIRE',
    icon: MessageSquareText,
    description:
      "Contact us about the products or services you're interested in.",
  },
  {
    number: '03',
    label: 'CONNECT',
    icon: Handshake,
    description:
      'Discuss availability, pricing, and the next steps directly with our team.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-white/10 bg-navy py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="Finding What You Need Is Simple."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(({ number, label, icon: Icon, description }) => (
            <div
              key={number}
              className="relative rounded-2xl border border-white/10 bg-surface p-6 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  {number} — {label}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-cyan border border-white/10">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-5 text-base leading-relaxed text-slate">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
