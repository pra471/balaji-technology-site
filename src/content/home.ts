import type { AppIconName } from '@/components/ui/icon';
import type { ServiceIconName } from '@/config/navigation';

export interface HomeServiceCardData {
  readonly id: 'training' | 'startup' | 'marketing' | 'digitalization';
  readonly icon: ServiceIconName;
  readonly shortName: string;
  readonly title: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly linkLabel: string;
  readonly href: string;
}

export const homeServicesCards: readonly HomeServiceCardData[] = [
  {
    id: 'training',
    icon: 'GraduationCap',
    shortName: 'Training & Placement',
    title: 'IT Training & Placement Support',
    summary:
      'Structured technology training with interview preparation and practical exercises, followed by placement assistance from our team.',
    highlights: [
      'Domain and technology training',
      'Interview preparation and mock interviews',
      'Practical, workplace-style exercises',
      'Placement guidance and application support',
    ],
    linkLabel: 'Enquire about training',
    href: '/services/training-placement',
  },
  {
    id: 'startup',
    icon: 'Rocket',
    shortName: 'Startup Support',
    title: 'Startup Support',
    summary:
      'Submit your idea with a presentation and pitch video. Our team reviews every application and contacts applicants about the outcome.',
    highlights: [
      'Idea submission with presentation and pitch video',
      'Review against internal criteria',
      'Direct follow-up on the outcome',
      'Guidance discussed with selected applicants',
    ],
    linkLabel: 'Submit your idea',
    href: '/services/startup-support',
  },
  {
    id: 'marketing',
    icon: 'Megaphone',
    shortName: 'Marketing Support',
    title: 'Marketing Support',
    summary:
      'Flexible marketing support, from one-time projects to ongoing promotional campaigns tailored to your business needs.',
    highlights: [
      'One-time, fixed-scope engagements',
      'Duration-based ongoing support',
      'Scope agreed before work starts',
      'Deliverables defined per engagement',
    ],
    linkLabel: 'Request a marketing consultation',
    href: '/services/marketing',
  },
  {
    id: 'digitalization',
    icon: 'Store',
    shortName: 'Digitalization',
    title: 'Business Digitalization & E-commerce',
    summary:
      'Get an existing business online — listed on e-commerce and quick-commerce platforms, or running on its own website.',
    highlights: [
      'E-commerce marketplace listing support',
      'Quick-commerce listing support',
      'Custom business website build',
      'Product catalogue preparation',
    ],
    linkLabel: 'Discuss your business',
    href: '/services/digitalization',
  },
];

export const howItWorksContent = {
  heading: 'How it works',
  intro:
    'The same four steps apply to every service, whether you are enquiring about training or submitting a startup idea.',
  steps: [
    {
      title: 'Choose a service',
      description: 'Read what each service covers and decide which one fits what you are trying to do.',
    },
    {
      title: 'Send us the details',
      description:
        'Complete the enquiry or application form. Startup applicants also attach a presentation and pitch video link.',
    },
    {
      title: 'We review it',
      description:
        'A member of our team reads every submission and assesses it against our criteria for that service.',
    },
    {
      title: 'We get back to you',
      description:
        'We contact you to discuss next steps, ask for anything missing, or let you know the outcome.',
    },
  ],
} as const;

export const ctaBandContent = {
  heading: 'Not sure which service fits?',
  text: 'Describe what you are trying to do and we will point you to the right place — or tell you plainly if we are not the right fit.',
  primaryCta: {
    label: 'Send us a message',
    href: '/contact',
  },
  secondaryCta: {
    label: 'Compare all services',
    href: '/services',
  },
} as const;

export interface PromiseCardData {
  readonly icon: AppIconName;
  readonly title: string;
  readonly text: string;
}

export const homeContent = {
  seo: {
    title: 'Balaji Technologies — IT training, startup, marketing and digitalization support',
    description:
      'We help people build IT careers and help businesses start, market and digitalize. Tell us what you need and our team will review your request.',
  },
  hero: {
    eyebrow: 'Four services, one team',
    heading: 'Practical support for careers, ideas and growing businesses',
    text: 'We help people build IT careers and help businesses start, market and digitalize. Tell us what you need and our team will review your request.',
    primaryCta: {
      label: 'Explore our services',
      href: '/services',
    },
    secondaryCta: {
      label: 'Talk to our team',
      href: '/contact',
    },
    note: 'No account needed. Every enquiry is read by a member of our team.',
  },
  whatWeDo: {
    heading: 'What we do',
    intro:
      'Pick the service that matches what you need. Each page explains what is included, what we confirm with you directly, and how to get in touch.',
  },
  promises: {
    heading: 'What we will and will not promise',
    intro:
      'A lot of organisations in this space promise outcomes they cannot control. We would rather be specific about where our work ends.',
    cards: [
      {
        icon: 'CheckCircle2',
        title: 'What we do',
        text: 'Deliver the training, review, marketing or build work we agree with you, and tell you honestly where you stand.',
      },
      {
        icon: 'ShieldAlert',
        title: 'What we cannot control',
        text: 'Hiring decisions, investor decisions, and whether a marketplace approves a listing. We support the process; we do not decide the outcome.',
      },
      {
        icon: 'FileText',
        title: 'Clear terms in writing',
        text: 'Scope, pricing and timelines depend on your goals and are confirmed in writing before work begins. Nothing on this site is an offer until put in writing.',
      },
    ] satisfies readonly PromiseCardData[],
  },
  faq: {
    heading: 'Common questions',
    intro:
      'Answers to what people ask most often. Anything that depends on pricing or policy is confirmed with you directly before work begins.',
    items: [
      {
        question: 'Do I need an account to contact you?',
        answer: 'No. Every enquiry and application form on this site works without signing up.',
      },
      {
        question: 'What happens to the information I submit?',
        answer:
          "It is sent to our team's private inbox and used only to review and respond to your request. We do not sell or publicly share the information you submit. Trusted service providers may process information where necessary to operate the website and provide our services.",
      },
      {
        question: 'Do you guarantee a job after training?',
        answer:
          'No. We provide training, interview preparation and placement assistance. We do not guarantee employment, and you should be cautious of any organisation that does.',
      },
      {
        question: 'Does submitting a startup idea guarantee support?',
        answer:
          'No. Applications are reviewed against internal criteria and only some applicants are shortlisted. We contact every applicant about the outcome.',
      },
      {
        question: 'Will my startup idea be kept confidential?',
        answer:
          'Your application is seen only by the team reviewing it. We do not publish applications. If you need a formal confidentiality agreement, tell us before you submit.',
      },
      {
        question: 'Can you get my products listed on a specific marketplace?',
        answer:
          'We support the onboarding and listing process, but acceptance is decided by the platform and depends on its own eligibility rules. We cannot promise approval.',
      },
      {
        question: 'How will I know you received my enquiry?',
        answer:
          'After you submit, you see a reference number on screen. Keep it, and quote it whenever you contact us about your enquiry.',
      },
    ],
  },
} as const;
