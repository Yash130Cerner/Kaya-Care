/**
 * Type definitions for the site content.
 * These mirror `src/data/siteContent.json`. If you add a field to the JSON,
 * add it here too so the components stay type-safe.
 */

export interface ImageRef {
  /** Path under /public, e.g. "/images/hero-treatment-room.jpg" */
  src: string;
  /** Descriptive alt text. Keep it meaningful, not "image of...". */
  alt: string;
  /** Short label shown on the placeholder until a real photo is added. */
  placeholderLabel: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface BookingForm {
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  serviceLabel: string;
  servicePlaceholder: string;
  dateLabel: string;
  timeLabel: string;
  timePlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  consentLabel: string;
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  successBody: string;
  closeLabel: string;
}

/** Copy for the call-to-book modal (booking.mode === "phone"). */
export interface BookingPhonePrompt {
  heading: string;
  intro: string;
  callLabel: string;
  copyLabel: string;
  copiedLabel: string;
}

export interface BookingContent {
  /** "phone"    → opens the call-to-book modal (BookingPhoneModal).
   *  "modal"    → opens the in-site appointment-request form (BookingModal).
   *  "external" → sends every Book button to `externalUrl` (e.g. Jane App). */
  mode: 'modal' | 'external' | 'phone';
  externalUrl: string;
  phonePrompt: BookingPhonePrompt;
  heading: string;
  intro: string;
  directBillingNote: string;
  /** Options for the "Preferred service" select. */
  services: string[];
  /** Options for the "Preferred time" select. */
  times: string[];
  form: BookingForm;
}

export interface LabeledItem {
  label: string;
}

export interface TreatmentItem {
  title: string;
  description: string;
  bestFor: string;
}

export interface StoryAct {
  heading: string;
  body: string;
  /** Rendered as hairline-divider-separated parts, e.g. ["India", "Physiotherapy"]. */
  caption: string[];
}

export interface EnvironmentItem {
  name: string;
  detail: string;
}

export interface MethodStep {
  index: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  attribution: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface SiteContent {
  brand: {
    name: string;
    shortName: string;
    credential: string;
    practitioner: string;
    monogram: string;
    tagline: string;
  };
  nav: {
    links: NavLink[];
    cta: string;
  };
  booking: BookingContent;
  hero: {
    eyebrow: string;
    headline: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryHref: string;
    trustLine: string[];
    image: ImageRef;
  };
  positioning: {
    text: string;
  };
  credibility: {
    items: LabeledItem[];
  };
  approach: {
    eyebrow: string;
    heading: string;
    body: string[];
    image: ImageRef;
  };
  treatments: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: TreatmentItem[];
    note: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    intro: string;
    portrait: ImageRef;
    pullQuote: string;
    acts: StoryAct[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    intro: string;
    environments: EnvironmentItem[];
    championship: {
      eyebrow: string;
      heading: string;
      body: string;
      image: ImageRef;
    };
  };
  method: {
    eyebrow: string;
    heading: string;
    intro: string;
    steps: MethodStep[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    isPlaceholder: boolean;
    placeholderNote?: string;
    items: Testimonial[];
  };
  bookingCta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryHref: string;
  };
  footer: {
    blurb: string;
    contactTitle: string;
    email: string;
    phone: string;
    location: string;
    socialTitle: string;
    social: FooterLink[];
    exploreTitle: string;
    /** Rendered as hairline-divider-separated parts. */
    registration: string[];
    disclaimer: string;
    policies: FooterLink[];
    copyright: string;
  };
}
