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

    // OPTION B — external provider (Jane App / ClinicSense / Noterro).
    // >>> FLIP HERE TO GO LIVE: in siteContent.json set booking.mode = "external"
    //     and booking.externalUrl = "<Nishit's public booking URL>".
    //     [GET FROM NISHIT — booking URL]. Until then mode stays "modal" and the
    //     in-site request form remains the fallback (do not delete the modal).
    // A dedicated platform is the production standard (calendars, reminders,
    // direct billing).
    if (mode === 'external' && externalUrl) {
      window.open(externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    // OPTION A — in-site appointment-request modal (default).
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
