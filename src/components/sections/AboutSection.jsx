import { Layers, MessageSquare, Sparkles } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';

const highlights = [
  {
    icon: Layers,
    title: 'Multi-Category Hub',
    detail: 'Furniture, gadgets, automobiles, electronics, and real estate under one roof.',
  },
  {
    icon: Sparkles,
    title: 'New & Fairly Used',
    detail: 'Flexible options tailored to different needs, styles, and budgets.',
  },
  {
    icon: MessageSquare,
    title: 'Direct Enquiries',
    detail: 'Reach Shajam directly via WhatsApp or telephone with zero friction.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/10 bg-surface py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Shajam"
              title="More Than a Marketplace. Your Everyday Connection to Quality."
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate sm:text-lg">
              <p>
                Shajam Marketing Agency brings multiple product categories under
                one roof, making it easier to discover products and opportunities
                that match your needs and preferences.
              </p>
              <p>
                Whether you&apos;re searching for furniture, gadgets, automobiles,
                electronics or real estate, we&apos;re here to make the connection
                easier.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-4">
              {highlights.map(({ icon: Icon, title, detail }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-2xl border border-white/8 bg-navy/70 p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-surface text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
