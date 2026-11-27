export const thankYouContent = {
  seo: {
    title: 'Submission received',
  },
  byType: {
    contact: {
      heading: 'Your message has been sent',
      text: 'A member of our team will read it and reply to the email address you gave us.',
    },
    training: {
      heading: 'Your training enquiry has been received',
      text: 'We will come back to you with the current programme details for the option you selected.',
    },
    marketing: {
      heading: 'Your consultation request has been received',
      text: 'We will review what you told us and reply with the options that fit, along with a scope and a price.',
    },
    digitalization: {
      heading: 'Your enquiry has been received',
      text: 'We will look at your category and come back to you about what the process involves.',
    },
    startup: {
      heading: 'Your application has been received',
      text: 'Our team reviews every application against internal criteria and will contact you about the outcome.',
    },
    default: {
      heading: 'Your submission has been received',
      text: 'A member of our team will review it and get back to you.',
    },
  },
  referenceBox: {
    label: 'Your reference number',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    note: 'Keep this number and quote it if you contact us about this submission.',
    emailedNote: 'We have also emailed it to you.',
  },
  followUpCard: {
    title: 'If you need to follow up',
    text: 'Use the contact form and include your reference number.',
    spamNote: 'If the confirmation email does not arrive, check your spam folder.',
  },
  buttons: {
    homeLabel: 'Back to homepage',
    homeHref: '/',
    servicesLabel: 'Explore other services',
    servicesHref: '/services',
  },
} as const;

export const notFoundContent = {
  seo: {
    title: 'Page not found',
  },
  eyebrow: 'Error 404',
  heading: 'We could not find that page',
  text: 'The link may be out of date, or the page may have moved. Nothing you submitted has been lost.',
  primaryCta: {
    label: 'Go to the homepage',
    href: '/',
  },
  secondaryCta: {
    label: 'Contact us',
    href: '/contact',
  },
  servicesHeading: 'Our services',
} as const;

export const errorPageContent = {
  heading: 'Something went wrong',
  text: 'This page could not be loaded. Please try again. If you were sending a form and did not see a reference number, your submission was not sent.',
  retryLabel: 'Try again',
  homeLabel: 'Go to the homepage',
  homeHref: '/',
} as const;
