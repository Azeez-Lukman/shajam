import { MessageCircle, Phone, QrCode } from 'lucide-react';
import { contacts } from '../../config/contacts';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

export function ContactSection({ qrSlot }) {
  return (
    <section
      id="contact"
      className="border-b border-white/10 bg-surface py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-navy p-6 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Copy & CTAs */}
            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow="Contact Dogare"
                title="Let's Help You Find What You Need."
                description="Have something in mind? Whether it's furniture, gadgets, a vehicle, electronics or property, Dogare is just a message away."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-surface p-4 transition-colors hover:border-gold/50"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold text-navy">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                      WhatsApp
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-white">
                      {contacts.whatsapp.display}
                    </p>
                  </div>
                </a>

                <a
                  href={contacts.phone.href}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-surface p-4 transition-colors hover:border-cyan/50"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan/40 bg-navy text-cyan">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                      Telephone
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold text-white">
                      {contacts.phone.display}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <Button
                  as="a"
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat With Us on WhatsApp
                </Button>
                <Button
                  as="a"
                  href={contacts.phone.href}
                  variant="secondary"
                  size="lg"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Dogare
                </Button>
              </div>
            </div>

            {/* Scan to Connect QR Panel (real QR code plugged in during Phase 4) */}
            <div className="flex justify-center lg:col-span-4 lg:justify-end">
              <div className="flex w-full max-w-[260px] flex-col items-center rounded-2xl border border-gold/25 bg-surface p-5 text-center">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                  Scan to Connect
                </p>

                <div className="mt-4 flex h-[176px] w-[176px] items-center justify-center rounded-xl bg-white p-3">
                  {qrSlot ?? (
                    <div className="flex flex-col items-center gap-2 text-navy">
                      <QrCode className="h-12 w-12" aria-hidden="true" />
                      <span className="text-[11px] font-semibold">
                        QR ready in Phase 4
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-xs font-medium text-slate">
                  Scan with your phone camera.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
