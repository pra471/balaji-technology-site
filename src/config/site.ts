export interface SocialLink {
  readonly label: string;
  readonly href: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly tagline: string;
  readonly description: string;
  readonly url: string | undefined;
  readonly isPreview: boolean;
  readonly contact: {
    readonly email: string | null;
    readonly phone: string | null;
    readonly whatsapp: string | null;
    readonly address: string | null;
    readonly hours: string | null;
  };
  readonly social: readonly SocialLink[];
  readonly legal: {
    readonly entityName: string | null;
    readonly registrationNumber: string | null;
    readonly jurisdiction: string | null;
    readonly dataRetentionPeriod: string | null;
    readonly privacyContactEmail: string | null;
    readonly lastUpdated: string | null;
  };
}

export const siteConfig: SiteConfig = {
  name: 'Balaji Technologies',
  shortName: 'BT',
  tagline: 'Training, startup, marketing and digitalization support for growing businesses',
  description:
    'We help people build IT careers and help businesses start, market and digitalize. Tell us what you need and our team will review your request.',

  // From NEXT_PUBLIC_SITE_URL. Never hard-code a domain.
  url: process.env.NEXT_PUBLIC_SITE_URL,

  // true until LAUNCH_CHECKLIST.md is complete. Shows the preview banner and sets noindex.
  isPreview: process.env.NEXT_PUBLIC_SITE_PREVIEW !== 'false',

  contact: {
    email: null, // e.g. 'hello@yourdomain.in', to be confirmed by owner
    phone: null, // e.g. '+91 XXXXX XXXXX', to be confirmed by owner
    whatsapp: null, // optional, to be confirmed by owner
    address: null, // optional, to be confirmed by owner
    hours: null, // e.g. 'Mon–Sat, 10:00–18:00 IST', to be confirmed by owner
  },

  social: [], // [{ label: 'LinkedIn', href: 'https://…' }], add only real URLs

  legal: {
    entityName: null, // registered business name
    registrationNumber: null, // e.g. Udyam / CIN / GSTIN, whichever applies
    jurisdiction: null, // e.g. 'Karnataka, India'
    dataRetentionPeriod: null, // e.g. '12 months'
    privacyContactEmail: null,
    lastUpdated: null, // date the legal pages were last reviewed
  },
};
