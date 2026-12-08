import { createContext, useContext, useState, ReactNode, useCallback } from 'react';

export interface BookingInitialState {
  serviceType?: string;
  contextItem?: string;
}

interface WhatsAppModalContextValue {
  isOpen: boolean;
  initialState: BookingInitialState;
  openBooking: (opts?: BookingInitialState) => void;
  closeBooking: () => void;
}

const WhatsAppModalContext = createContext<WhatsAppModalContextValue | null>(null);

export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialState, setInitialState] = useState<BookingInitialState>({});

  const openBooking = useCallback((opts: BookingInitialState = {}) => {
    setInitialState(opts);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <WhatsAppModalContext.Provider value={{ isOpen, initialState, openBooking, closeBooking }}>
      {children}
    </WhatsAppModalContext.Provider>
  );
}

export function useWhatsAppBooking() {
  const ctx = useContext(WhatsAppModalContext);
  if (!ctx) {
    throw new Error('useWhatsAppBooking must be used inside WhatsAppProvider');
  }
  return ctx;
}
