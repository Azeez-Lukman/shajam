import { MessageCircle } from 'lucide-react';
import { buildProductWhatsAppUrl } from '../../utils/whatsapp';
import { SafeImage } from '../ui/SafeImage';

export function ProductCard({ item, categoryMessage }) {
  const enquiryUrl = buildProductWhatsAppUrl(categoryMessage, item.title);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition-colors duration-200 hover:border-gold/45">
      <div className="p-3 pb-0">
        <SafeImage
          src={item.image}
          alt={item.alt}
          aspectClass="aspect-[4/3]"
          className="rounded-xl"
          imgClassName="group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-lg font-bold leading-snug text-white">
          {item.title}
        </h4>
        {item.description && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
            {item.description}
          </p>
        )}

        <div className="mt-5 border-t border-white/8 pt-4">
          {item.price && (
            <p className="mb-3 font-display text-sm font-bold tracking-tight text-gold sm:text-[15px]">
              {item.price}
            </p>
          )}
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-gold/40 bg-navy px-4 py-2 text-sm font-semibold text-gold transition-colors duration-200 hover:bg-gold hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
