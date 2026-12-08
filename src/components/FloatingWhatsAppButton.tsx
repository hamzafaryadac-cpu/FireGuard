import { MessageSquare } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useWhatsAppBooking } from './WhatsAppContext';

export function FloatingWhatsAppButton() {
  const { pathname } = useLocation();
  const { openBooking, isOpen } = useWhatsAppBooking();

  // Hide on the dedicated Contact page (which embeds the contact form step directly) and when modal is open
  if (pathname === '/contact' || isOpen) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => openBooking()}
      aria-label="Book consultation on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 sm:px-5 sm:py-3 bg-[#1C1F24] hover:bg-[#C83E1C] text-white border border-[#1C1F24] shadow-lg transition-colors duration-200 whitespace-nowrap"
    >
      <MessageSquare className="w-4 h-4 stroke-[1.5] text-[#F5A524]" />
      <span className="text-sm font-semibold">WhatsApp Consultation</span>
    </button>
  );
}
