import { ArrowRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { useWhatsAppBooking } from './WhatsAppContext';

interface FinalCtaBandProps {
  heading?: string;
  subheading?: string;
  contextItem?: string;
  serviceType?: string;
}

export function FinalCtaBand({
  heading = 'Book a consultation on WhatsApp',
  subheading = 'Speak directly with a Fire Guard field engineer to schedule a site assessment, compliance check, or hardware quote.',
  contextItem,
  serviceType,
}: FinalCtaBandProps) {
  const { openBooking } = useWhatsAppBooking();

  return (
    <div className="bg-[#1C1F24] text-white border border-[#2D3138] p-8 sm:p-12 lg:p-14">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#F5A524]">
            Direct Engineering Desk
          </p>
          <h2 className="font-display text-section text-white">{heading}</h2>
          <p className="text-[#B6BCC6] text-base leading-relaxed">{subheading}</p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => openBooking({ serviceType, contextItem })}
            className="group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 bg-[#E4572E] hover:bg-[#B93A1A] text-white font-semibold text-base transition-colors whitespace-nowrap"
          >
            <span>Book a consultation on WhatsApp</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          <a
            href={`tel:${SITE_CONFIG.phoneDisplay.replace(/[^\d+]/g, '')}`}
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-3.5 border border-[#5B6470] hover:border-white text-white text-sm font-medium transition-colors whitespace-nowrap tabular-nums"
          >
            <Phone className="w-4 h-4 stroke-[1.5] text-[#F5A524]" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
