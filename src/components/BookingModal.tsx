import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { content } from '@/data/content';
import { useBooking } from '@/context/BookingContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';

type Status = 'idle' | 'submitting' | 'success';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
  consent: boolean;
}

const EMPTY: FormValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: '',
  consent: false,
};

const emailValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export function BookingModal() {
  const { isOpen, close } = useBooking();
  const { form, services, times, heading, intro } = content.booking;
  const containerRef = useFocusTrap(isOpen, close);

  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const titleId = 'booking-title';
  const introId = 'booking-intro';

  // Reset the form a moment after the modal closes
  useEffect(() => {
    if (isOpen) return;
    const t = setTimeout(() => {
      setValues(EMPTY);
      setErrors({});
      setStatus('idle');
    }, 250);
    return () => clearTimeout(t);
  }, [isOpen]);

  const isReturningVisitor = useMemo(() => status === 'success', [status]);

  if (!isOpen) return null;

  const update = (key: keyof FormValues, value: string | boolean) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): Partial<Record<keyof FormValues, string>> => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) next.email = 'Please enter your email.';
    else if (!emailValid(values.email)) next.email = 'Please enter a valid email address.';
    if (!values.phone.trim()) next.phone = 'Please enter a phone number.';
    if (!values.consent) next.consent = 'Please provide consent so Nishit can reply.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      // Move focus to the first field with an error
      const firstKey = Object.keys(found)[0];
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`);
      el?.focus();
      return;
    }

    setStatus('submitting');

    // ───────────────────────────────────────────────────────────────
    // BACKEND INTEGRATION POINT
    // There is no server yet, so we simulate a successful submission.
    //
    // To connect a real backend later, replace the setTimeout below with one of:
    //
    //  1) Your own API / serverless function:
    //     await fetch('/api/booking-request', {
    //       method: 'POST',
    //       headers: { 'Content-Type': 'application/json' },
    //       body: JSON.stringify(values),
    //     });
    //
    //  2) An email service (e.g. Formspree, Resend, EmailJS) - send `values`
    //     to the practitioner's inbox.
    //
    //  3) A booking platform: in most cases an RMT will use Jane App, Noterro,
    //     ClinicSense, or Calendly instead of this form. To switch entirely to
    //     that flow, set booking.mode = "external" and booking.externalUrl in
    //     siteContent.json - every "Book" button will then open that provider
    //     and this modal won't be shown.
    // ───────────────────────────────────────────────────────────────
    setTimeout(() => {
      setStatus('success');
    }, 900);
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
        className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-card bg-canvas p-7 shadow-soft-lg motion-safe:animate-fade-up sm:rounded-card sm:p-9"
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

        {isReturningVisitor ? (
          /* ---------- Success state ---------- */
          <div className="py-8 text-center" role="status">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest text-ivory-mist">
              <span aria-hidden="true" className="text-xl">✓</span>
            </div>
            <h2 id={titleId} className="mt-6 font-display text-2xl text-forest">
              {form.successTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-sm leading-relaxed text-muted">
              {form.successBody}
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-8 inline-flex items-center justify-center rounded-btn bg-forest px-7 py-3 text-[0.78rem] font-medium uppercase tracking-[0.04em] text-ivory-mist transition-colors hover:bg-forest-deep"
            >
              {form.closeLabel}
            </button>
          </div>
        ) : (
          /* ---------- Form state ---------- */
          <>
            <h2 id={titleId} className="font-display text-2xl text-forest">
              {heading}
            </h2>
            <p id={introId} className="mt-2 text-sm leading-relaxed text-muted">
              {intro}
            </p>

            <form ref={formRef} noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
              <Field
                id="bk-name"
                name="name"
                label={form.nameLabel}
                required
                value={values.name}
                error={errors.name}
                onChange={(v) => update('name', v)}
                autoComplete="name"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id="bk-email"
                  name="email"
                  type="email"
                  label={form.emailLabel}
                  required
                  value={values.email}
                  error={errors.email}
                  onChange={(v) => update('email', v)}
                  autoComplete="email"
                />
                <Field
                  id="bk-phone"
                  name="phone"
                  type="tel"
                  label={form.phoneLabel}
                  required
                  value={values.phone}
                  error={errors.phone}
                  onChange={(v) => update('phone', v)}
                  autoComplete="tel"
                />
              </div>

              {/* Service select */}
              <div>
                <label htmlFor="bk-service" className="mb-1.5 block text-sm font-medium text-forest">
                  {form.serviceLabel}
                </label>
                <select
                  id="bk-service"
                  name="service"
                  value={values.service}
                  onChange={(e) => update('service', e.target.value)}
                  className="w-full rounded-btn border border-hairline bg-surface px-4 py-3 text-ink outline-none transition-colors focus:border-forest"
                >
                  <option value="">{form.servicePlaceholder}</option>
                  {services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Date */}
                <div>
                  <label htmlFor="bk-date" className="mb-1.5 block text-sm font-medium text-forest">
                    {form.dateLabel}
                  </label>
                  <input
                    id="bk-date"
                    name="date"
                    type="date"
                    value={values.date}
                    onChange={(e) => update('date', e.target.value)}
                    className="w-full rounded-btn border border-hairline bg-surface px-4 py-3 text-ink outline-none transition-colors focus:border-forest"
                  />
                </div>
                {/* Time */}
                <div>
                  <label htmlFor="bk-time" className="mb-1.5 block text-sm font-medium text-forest">
                    {form.timeLabel}
                  </label>
                  <select
                    id="bk-time"
                    name="time"
                    value={values.time}
                    onChange={(e) => update('time', e.target.value)}
                    className="w-full rounded-btn border border-hairline bg-surface px-4 py-3 text-ink outline-none transition-colors focus:border-forest"
                  >
                    <option value="">{form.timePlaceholder}</option>
                    {times.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="bk-message" className="mb-1.5 block text-sm font-medium text-forest">
                  {form.messageLabel}
                </label>
                <textarea
                  id="bk-message"
                  name="message"
                  rows={3}
                  value={values.message}
                  placeholder={form.messagePlaceholder}
                  onChange={(e) => update('message', e.target.value)}
                  className="w-full resize-none rounded-btn border border-hairline bg-surface px-4 py-3 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-forest"
                />
              </div>

              {/* Consent */}
              <div>
                <label htmlFor="bk-consent" className="flex items-start gap-3 text-sm text-ink">
                  <input
                    id="bk-consent"
                    name="consent"
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => update('consent', e.target.checked)}
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? 'bk-consent-err' : undefined}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-hairline text-forest accent-[#25302A]"
                  />
                  <span className="leading-relaxed text-muted">{form.consentLabel}</span>
                </label>
                {errors.consent && (
                  <p id="bk-consent-err" role="alert" className="mt-1.5 text-xs text-[#9B4A33]">
                    {errors.consent}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-2 w-full rounded-btn bg-forest px-7 py-4 text-[0.8rem] font-medium uppercase tracking-[0.04em] text-ivory-mist shadow-soft transition-all hover:bg-forest-deep disabled:opacity-60"
              >
                {status === 'submitting' ? form.submittingLabel : form.submitLabel}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- Reusable text field with accessible error messaging ---------- */
function Field({
  id,
  name,
  label,
  value,
  onChange,
  error,
  type = 'text',
  required = false,
  autoComplete,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const errId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-forest">
        {label}
        {required && (
          <span className="text-clay" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full rounded-btn border bg-surface px-4 py-3 text-ink outline-none transition-colors focus:border-forest ${
          error ? 'border-[#9B4A33]' : 'border-hairline'
        }`}
      />
      {error && (
        <p id={errId} role="alert" className="mt-1.5 text-xs text-[#9B4A33]">
          {error}
        </p>
      )}
    </div>
  );
}
