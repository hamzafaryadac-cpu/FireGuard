import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useWhatsAppBooking } from './WhatsAppContext';
import { WhatsAppBookingForm } from './WhatsAppBookingForm';

export function WhatsAppModal() {
  const { isOpen, initialState, closeBooking } = useWhatsAppBooking();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeBooking]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1F24]/70"
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          onClick={closeBooking}
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white border border-[#1C1F24] p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#E3E1DC]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-1">
                  WhatsApp Consultation
                </p>
                <h2 id="whatsapp-modal-title" className="font-display text-3xl text-[#1C1F24]">
                  Schedule Site Assessment or Equipment Enquiry
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close consultation form"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-[#E3E1DC] text-[#1C1F24] hover:bg-[#F7F6F3] transition-colors shrink-0"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <WhatsAppBookingForm
              defaultServiceType={initialState.serviceType || 'New System Installation'}
              contextItem={initialState.contextItem}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
