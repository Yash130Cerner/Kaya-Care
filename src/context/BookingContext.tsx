import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { content } from '@/data/content';

interface BookingContextValue {
  /** Whether the modal is open. */
  isOpen: boolean;
  /** Call from any "Book" button. Opens the modal, or redirects to an
   *  external provider (Jane App, Calendly, etc.) when configured in JSON. */
  requestBooking: () => void;
  /** Close the modal. */
  close: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const requestBooking = useCallback(() => {
    const { mode, externalUrl } = content.booking;

    // booking.mode (siteContent.json) controls what a "Book a Session" click does:
    //   "phone"    → opens the call-to-book modal (BookingPhoneModal) - ACTIVE NOW,
    //                temporary until an online booking platform is set up.
    //   "modal"    → opens the in-site appointment-request form (BookingModal).
    //   "external" → opens an external platform (Jane App / ClinicSense / Noterro)
    //                at booking.externalUrl in a new tab. [GET FROM NISHIT - URL]
    if (mode === 'external' && externalUrl) {
      window.open(externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    // "phone" and "modal" both open an in-site modal; the rendered modal is
    // chosen by booking.mode in App.tsx.
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, requestBooking, close }),
    [isOpen, requestBooking, close],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within a BookingProvider');
  return ctx;
}
