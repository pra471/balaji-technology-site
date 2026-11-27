export type ServiceIconName = 'GraduationCap' | 'Rocket' | 'Megaphone' | 'Store';

export interface ServiceNavItem {
  readonly icon: ServiceIconName;
  readonly label: string;
  readonly description: string;
  readonly href: string;
}

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export const previewBannerCopy =
  'Preview version. Service details, pricing and legal terms are still being confirmed and are not an offer.';

export const headerNav = {
  servicesLabel: 'Services',
  compareAllLabel: 'Compare all services',
  compareAllHref: '/services',
  ctaLabel: 'Get started',
  ctaHref: '/contact',
  links: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies readonly NavLinkItem[],
} as const;

export const serviceNavItems: readonly ServiceNavItem[] = [
  {
    icon: 'GraduationCap',
    label: 'Training & Placement',
    description: 'Tech training, interview prep and placement guidance',
    href: '/services/training-placement',
  },
  {
    icon: 'Rocket',
    label: 'Startup Support',
    description: 'Submit your idea for review by our team',
    href: '/services/startup-support',
  },
  {
    icon: 'Megaphone',
    label: 'Marketing Support',
    description: 'One-time or ongoing promotion for your business',
    href: '/services/marketing',
  },
  {
    icon: 'Store',
    label: 'Digitalization',
    description: 'Get listed online or get your own website',
    href: '/services/digitalization',
  },
];

export const footerNav = {
  tagline: 'Training, startup, marketing and digitalization support for growing businesses.',
  pendingContactNotice: {
    beforeLink: 'Contact details are published once the organisation confirms them. Use the ',
    linkLabel: 'contact form',
    linkHref: '/contact',
    afterLink: ' to reach us in the meantime.',
  },
  columns: {
    services: {
      heading: 'Services',
      links: serviceNavItems.map((item) => ({ label: item.label, href: item.href })),
    },
    organisation: {
      heading: 'Organisation',
      links: [
        { label: 'About us', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ] satisfies readonly NavLinkItem[],
    },
    legal: {
      heading: 'Legal',
      links: [
        { label: 'Privacy policy', href: '/privacy' },
        { label: 'Terms of service', href: '/terms' },
      ] satisfies readonly NavLinkItem[],
    },
  },
  bottomNote: 'We do not guarantee employment, funding, sales or marketplace approval.',
} as const;
