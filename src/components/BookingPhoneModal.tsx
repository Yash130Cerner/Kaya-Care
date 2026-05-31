import { useEffect, useState } from 'react';
import { content } from '@/data/content';
import { useBooking } from '@/context/BookingContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { Button } from '@/components/ui/Button';

/**
 * Call-to-book modal — shown when `booking.mode === "phone"`.
 *
 * A temporary flow while there is no online booking platform: clicking any
 * "Book a Session" button opens this instead of the appointment-request form
 * (BookingModal). To restore the form, set `booking.mode` back to "modal".
 *
 * Device behaviour of the tel: links:
 *   - phones  → open the dialer with the number pre-filled
 *   - tablet / desktop → may open FaceTime / Skype / Phone Link, or nothing —
 *     so the number is always shown and a "Copy number" button is offered as a
 *     reliable fallback.
 */
export function BookingPhoneModal() {
  const { isOpen, close } = useBooking();
  const { phonePrompt, directBillingNote, form } = content.booking;
  const phone = content.footer.phone;
  const telHref = `tel:+1${phone.replace(/\D/g, '')}`;
  const containerRef = useFocusTrap(isOpen, close);
  const [copied, setCopied] = useState(false);

  const titleId = 'booking-phone-title';
  const introId = 'booking-phone-intro';

  // Reset the "copied" label shortly after the modal closes
  useEffect(() => {
    if (isOpen) return;
    const t = setTimeout(() => setCopied(false), 250);
    return () => clearTimeout(t);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. non-secure context) — the number is visible to copy by hand.
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="presentation"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-forest-deep/55 backdrop-blur-sm motion-safe:animate-fade-in"
        onClick={close}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={introId}
        tabIndex={-1}
        className="relative z-10 w-full max-w-md rounded-t-card bg-canvas p-7 text-center shadow-soft-lg motion-safe:animate-fade-up sm:rounded-card sm:p-9"
      >
        {/* Close */}
        <button
          type="button"
          onClick={close}
          aria-label={form.closeLabel}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-stone hover:text-forest"
        >
          <span aria-hidden="true" className="text-lg leading-none">×</span>
        </button>

        <h2 id={titleId} className="font-display text-2xl text-forest">
          {phonePrompt.heading}
        </h2>
        <p id={introId} className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          {phonePrompt.intro}
        </p>

        {/* The number — tap to call on a phone, readable & copyable everywhere */}
        <a
          href={telHref}
          className="mt-7 inline-block font-display text-3xl tracking-tight text-forest transition-colors hover:text-clay sm:text-4xl"
        >
          {phone}
        </a>

        <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
          <Button variant="primary" size="lg" withArrow href={telHref}>
            {phonePrompt.callLabel}
          </Button>
          <Button variant="secondary" size="lg" onClick={handleCopy}>
            {copied ? phonePrompt.copiedLabel : phonePrompt.copyLabel}
          </Button>
        </div>

        {directBillingNote && (
          <p className="mt-7 text-xs uppercase tracking-eyebrow text-muted">{directBillingNote}</p>
        )}
      </div>
    </div>
  );
}
