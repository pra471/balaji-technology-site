import type { AppIconName } from '@/components/ui/icon';

export interface DetailConfirmItem {
  readonly icon: AppIconName;
  readonly text: string;
}

export const sharedServiceContent = {
  breadcrumbHome: 'Home',
  breadcrumbServices: 'Services',
  compareAllCta: {
    label: 'Compare all services',
    href: '/services',
  },
  detailsWeConfirm: {
    heading: 'Details we confirm with you directly',
    text: 'These details depend on your requirements and goals. Enquire with us and we will share the applicable options and scope in writing.',
  },
  consent: {
    text: 'I agree that the details I have provided may be sent to and stored by the team to respond to this enquiry.',
    linkLabel: 'Privacy policy',
    linkHref: '/privacy',
  },
  formFooterNote: 'We reply to the email address you give us. Fields marked * are required.',
  requiredLegend: '* Required',
} as const;

export const servicesOverviewContent = {
  seo: {
    title: 'Our services',
    description:
      'Four services: IT training and placement support, startup support, marketing support, and business digitalization and e-commerce.',
  },
  heading: 'Our services',
  text: 'Each service has its own enquiry form and requirements. Read what is included, then send us the details — a member of our team reviews every submission.',
} as const;

export const trainingServiceContent = {
  seo: {
    title: 'IT Training & Placement Support',
    description:
      'Technology training with interview preparation, mock interviews, practical exercises and placement assistance. We do not guarantee employment.',
  },
  shortName: 'Training & Placement',
  hero: {
    heading: 'IT Training & Placement Support',
    text: 'Structured technology training with interview preparation and practical exercises, followed by placement assistance from our team.',
    primaryCta: {
      label: 'Enquire about training',
      href: '#enquire',
    },
  },
  optionsSection: {
    heading: 'Two ways to train with us',
    intro:
      'Both options cover the same core training. The difference is whether you also want structured support getting into a role afterwards.',
    includesHeading: 'What it includes',
    cards: [
      {
        title: 'General Training',
        text: 'Structured training in a technology domain, with practical exercises and assessments so you can demonstrate what you have learned.',
        includes: [
          'Domain or technology training sessions',
          'Practical, workplace-style exercises',
          'Progress assessment',
        ],
        footnote: 'Fees, duration and schedule are confirmed with you before you enrol.',
      },
      {
        title: 'General Training + Support',
        text: 'Everything in General Training, plus structured help getting interview-ready and applying for roles.',
        includes: [
          'Everything in General Training',
          'Interview preparation sessions',
          'Mock interviews with feedback',
          'Placement guidance and application support',
        ],
        footnote: 'Fees, duration and schedule are confirmed with you before you enrol.',
      },
    ],
  },
  beforeEnquire: {
    hiddenHeading: 'Before you enquire',
    noticeCard: {
      tone: 'neutral' as const,
      icon: 'Briefcase' as AppIconName,
      title: 'About placement support',
      text: 'Placement support means we help you prepare and apply: interview practice, feedback on your profile, and guidance through the process. Hiring decisions belong to employers. We do not guarantee a job, an interview, or a salary, and we are not an employment agency.',
    },
    detailsItems: [
      { icon: 'BookOpen', text: 'Course list, syllabus and delivery mode' },
      { icon: 'CalendarClock', text: 'Programme duration and schedule' },
      { icon: 'IndianRupee', text: 'Fees, instalments and refund terms' },
      { icon: 'UserCheck', text: 'Eligibility requirements' },
      { icon: 'Briefcase', text: 'Exactly what placement support includes' },
    ] satisfies readonly DetailConfirmItem[],
  },
  formSection: {
    anchorId: 'enquire',
    heading: 'Enquire about training',
    text: 'Tell us which option interests you and what you want to work towards. We will reply with the current programme details.',
    submitLabel: 'Send training enquiry',
    whatHappensNext:
      'We will come back to you with the current programme details for the option you selected.',
    optionChoices: [
      { value: 'general', label: 'General Training' },
      { value: 'general_support', label: 'General Training + Support' },
    ],
  },
} as const;

export const startupServiceContent = {
  seo: {
    title: 'Startup Support',
    description:
      'Submit your startup idea with a presentation and pitch video. Every application is reviewed; submission does not guarantee selection.',
  },
  shortName: 'Startup Support',
  hero: {
    heading: 'Startup Support',
    text: 'Submit your idea with a presentation and pitch video. Our team reviews every application and contacts applicants about the outcome.',
    primaryCta: {
      label: 'Submit your idea',
      href: '#apply',
    },
  },
  processSection: {
    heading: 'How the process works',
    intro: 'Five steps, from submission to outcome. We tell every applicant where they stand.',
    steps: [
      {
        title: 'Read the terms',
        description: 'Check what this service does and does not offer before you share your idea.',
      },
      {
        title: 'Submit your application',
        description:
          'Give us your contact details, your idea, a presentation file, and a link to your pitch video.',
      },
      {
        title: 'We review it',
        description:
          'Our team assesses the submission against internal criteria. Only the team reviewing applications can see yours.',
      },
      {
        title: 'We tell you the outcome',
        description: 'We contact you — whether you are shortlisted or not.',
      },
      {
        title: 'Shortlisted applicants talk to us',
        description:
          'If you are selected, we discuss what support could look like. Anything formal is put in writing separately.',
      },
    ],
  },
  beforeApply: {
    hiddenHeading: 'Before you apply',
    cards: [
      {
        tone: 'info' as const,
        icon: 'Lightbulb' as AppIconName,
        title: 'Your idea stays yours',
        text: 'Submitting an application does not transfer any rights, equity or ownership, and does not create a partnership or investment arrangement.',
      },
      {
        tone: 'neutral' as const,
        icon: 'ShieldAlert' as AppIconName,
        title: 'What we cannot promise',
        text: 'We cannot promise selection, funding, introductions, or that your idea will succeed. Only some applications are shortlisted.',
      },
      {
        tone: 'success' as const,
        icon: 'Lock' as AppIconName,
        title: 'How your application is handled',
        text: 'Your application and presentation are sent only to the team that reviews applications. We do not publish or share applications. If you need a confidentiality agreement first, contact us before you apply.',
      },
    ],
    detailsItems: [
      { icon: 'UserCheck', text: 'Eligibility criteria for applicants' },
      { icon: 'ClipboardCheck', text: 'How submissions are evaluated' },
      { icon: 'Handshake', text: 'What support selected applicants receive' },
      { icon: 'FileSignature', text: 'Whether any written agreement applies' },
      { icon: 'Clock', text: 'Review turnaround time' },
    ] satisfies readonly DetailConfirmItem[],
  },
  formSection: {
    anchorId: 'apply',
    heading: 'Submit your idea',
    text: 'Share your idea with a presentation and a link to your pitch video. Every application is reviewed by our team.',
    haveReadyTitle: 'Have these ready',
    haveReadyItems: [
      'A presentation file: PDF, PPTX or PPT, up to 4 MB',
      'A link to your pitch video that anyone with the link can view',
      'A short summary of your idea, the problem it solves and who it is for',
    ],
    sections: {
      personal: 'Personal Information',
      startup: 'Startup Details',
      idea: 'Idea Description',
      pitch: 'Pitch & Presentation',
    },
    beforeSubmitTitle: 'Before you submit',
    beforeSubmitText:
      'Submitting an application does not guarantee selection or support, and does not create any partnership or investment arrangement. If you need a confidentiality agreement in place first, contact us before submitting.',
    consentText:
      'I agree that my application, presentation and pitch video link may be sent to and reviewed by the team for the purpose of assessing this application.',
    submitLabel: 'Submit application',
    whatHappensNext:
      'Our team reviews every application against internal criteria and will contact you about the outcome.',
  },
} as const;

export const marketingServiceContent = {
  seo: {
    title: 'Marketing Support',
    description:
      'One-time and duration-based marketing engagements. Scope and price are confirmed in writing before any work begins.',
  },
  shortName: 'Marketing Support',
  hero: {
    heading: 'Marketing Support',
    text: 'Flexible marketing support, from one-time projects to ongoing promotional campaigns tailored to your business needs.',
    primaryCta: {
      label: 'Request a marketing consultation',
      href: '#enquire',
    },
  },
  optionsSection: {
    heading: 'Engagement options',
    intro:
      'Marketing works better as a sustained effort than as a single campaign, which is why most options run over a fixed term. We agree the scope with you before anything starts.',
    bestSuitedLabel: 'Best suited to:',
    footnote: 'Price shared with your written scope.',
    cards: [
      {
        name: 'One-time project',
        badge: 'One-time',
        summary:
          'A single fixed-scope piece of marketing work, agreed up front and delivered once. Ongoing management after delivery is not included.',
        bestSuitedTo: 'Businesses with one specific launch or campaign in mind',
      },
      {
        name: '3-month engagement',
        badge: '3 months',
        summary:
          'A short engagement to establish a baseline and test what works for your business.',
        bestSuitedTo: 'Businesses starting marketing for the first time',
      },
      {
        name: '6-month engagement',
        badge: '6 months',
        summary:
          'Long enough to build on what the first few months show, and to adjust the approach.',
        bestSuitedTo: 'Businesses with a product or service already selling',
      },
      {
        name: '8-month engagement',
        badge: '8 months',
        summary: 'An extended engagement for businesses working to a seasonal or launch calendar.',
        bestSuitedTo: 'Businesses with a defined campaign period',
      },
      {
        name: '12-month engagement',
        badge: '12 months',
        summary:
          'A full year of sustained marketing, with the scope reviewed as the business changes.',
        bestSuitedTo: 'Established businesses treating marketing as an ongoing function',
      },
    ],
    note: 'Not sure which one fits? Choose "Not sure yet" in the form and we will recommend an option.',
  },
  beforeEnquire: {
    hiddenHeading: 'Before you enquire',
    noticeCard: {
      tone: 'info' as const,
      icon: 'MessageSquareText' as AppIconName,
      title: 'How we quote',
      text: 'We look at what you are promoting, who you are trying to reach, and what you have already tried. You get a written scope and price before we start — there is no obligation in asking.',
    },
    detailsItems: [
      { icon: 'CalendarRange', text: 'Confirmed plan durations' },
      { icon: 'IndianRupee', text: 'Pricing for each option' },
      { icon: 'ListChecks', text: 'Deliverables and exclusions for each option' },
      { icon: 'Package', text: 'Whether the one-time option is a fixed project or a period of service' },
      { icon: 'RefreshCw', text: 'Renewal and cancellation terms' },
    ] satisfies readonly DetailConfirmItem[],
  },
  formSection: {
    anchorId: 'enquire',
    heading: 'Request a marketing consultation',
    text: 'Tell us about your business and what you are trying to promote. We will come back with a scope and a price before any work starts.',
    submitLabel: 'Request consultation',
    whatHappensNext:
      'We will review what you told us and reply with the options that fit, along with a scope and a price.',
    optionChoices: [
      { value: 'undecided', label: 'Not sure yet — recommend something' },
      { value: 'one_time', label: 'One-time project' },
      { value: 'm3', label: '3-month engagement' },
      { value: 'm6', label: '6-month engagement' },
      { value: 'm8', label: '8-month engagement' },
      { value: 'm12', label: '12-month engagement' },
    ],
  },
} as const;

export const digitalizationServiceContent = {
  seo: {
    title: 'Business Digitalization & E-commerce',
    description:
      'Get your business online with e-commerce listing support, quick-commerce listing support, or your own website.',
  },
  shortName: 'Digitalization',
  hero: {
    heading: 'Business Digitalization & E-commerce',
    text: 'Get an existing business online — listed on e-commerce and quick-commerce platforms, or running on its own website.',
    primaryCta: {
      label: 'Discuss your business',
      href: '#enquire',
    },
  },
  optionsSection: {
    heading: 'Three ways to get online',
    intro:
      'Each option addresses a different business need. We will help you identify the approach that best fits your products and business goals.',
    suitedToLabel: 'Suited to:',
    whatWeDoLabel: 'What we do',
    cards: [
      {
        icon: 'ShoppingBag' as AppIconName,
        title: 'E-commerce listing support',
        text: 'We help you prepare and submit what a marketplace needs — product information, images, categories and pricing structure — and guide you through its onboarding process.',
        suitedTo: 'Businesses with products ready to sell that want reach beyond their area',
        whatWeDo: [
          'Account and seller-profile setup guidance',
          'Product catalogue preparation',
          'Listing creation and category mapping',
          'Guidance on platform requirements',
        ],
      },
      {
        icon: 'Zap' as AppIconName,
        title: 'Quick-commerce listing support',
        text: 'The same support aimed at fast-delivery platforms, which usually have stricter requirements around stock, packaging and fulfilment speed.',
        suitedTo: 'Local businesses with stock on hand that can fulfil quickly',
        whatWeDo: [
          'Eligibility review for the platform',
          'Catalogue and packaging information prep',
          'Listing submission support',
          'Guidance on fulfilment expectations',
        ],
      },
      {
        icon: 'Globe' as AppIconName,
        title: 'Own business website',
        text: "A website you own outright, rather than a presence on someone else's platform. We cover discovery, design, build and launch.",
        suitedTo: 'Businesses that want their own storefront and direct customer relationship',
        whatWeDo: [
          'Requirements discovery',
          'Design and build',
          'Launch and handover',
          'Optional ongoing maintenance',
        ],
      },
    ],
  },
  beforeEnquire: {
    hiddenHeading: 'Before you enquire',
    noticeCard: {
      tone: 'neutral' as const,
      icon: 'ShieldAlert' as AppIconName,
      title: 'About marketplace approval',
      text: 'We are not affiliated with, endorsed by, or an agent of any marketplace or quick-commerce platform. Each platform decides which sellers and products it accepts, using its own eligibility rules. We support your application; we cannot approve it.',
    },
    detailsItems: [
      { icon: 'Store', text: 'Which marketplaces and quick-commerce platforms are supported' },
      { icon: 'ClipboardList', text: 'What platform onboarding includes' },
      { icon: 'Globe', text: 'Website build scope, timeline and pricing' },
      { icon: 'Wrench', text: 'Scope, availability and pricing of ongoing maintenance' },
    ] satisfies readonly DetailConfirmItem[],
  },
  formSection: {
    anchorId: 'enquire',
    heading: 'Discuss your business',
    text: 'Tell us what you sell and where you want it available. We will explain what the process involves for your category.',
    submitLabel: 'Send enquiry',
    whatHappensNext:
      'We will look at your category and come back to you about what the process involves.',
    optionChoices: [
      { value: 'ecommerce', label: 'E-commerce listing support' },
      { value: 'quick_commerce', label: 'Quick-commerce listing support' },
      { value: 'website', label: 'Own business website' },
      { value: 'not_sure', label: 'Not sure yet' },
    ],
    productCountChoices: [
      { value: '1-10', label: '1-10' },
      { value: '11-50', label: '11-50' },
      { value: '51-200', label: '51-200' },
      { value: '201-1000', label: '201-1000' },
      { value: '1000+', label: '1000+' },
      { value: 'na', label: 'Not applicable' },
    ],
  },
} as const;
