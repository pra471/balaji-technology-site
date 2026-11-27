import type { FormType } from '@/lib/reference';

export const emailContent = {
  teamFromName: 'Balaji Technologies Website',
  visitorFromName: 'Balaji Technologies',
  notProvided: 'Not provided',
  formLabels: {
    training: 'training enquiry',
    startup: 'startup application',
    marketing: 'marketing enquiry',
    digitalization: 'digitalization enquiry',
    contact: 'contact enquiry',
  } satisfies Record<FormType, string>,
  confirmationNouns: {
    training: 'training enquiry',
    startup: 'application',
    marketing: 'consultation request',
    digitalization: 'enquiry',
    contact: 'message',
  } satisfies Record<FormType, string>,
  whatHappensNext: {
    training:
      'We will come back to you with the current programme details for the option you selected.',
    startup:
      'Our team reviews every application against internal criteria and will contact you about the outcome.',
    marketing:
      'We will review what you told us and reply with the options that fit, along with a scope and a price.',
    digitalization:
      'We will look at your category and come back to you about what the process involves.',
    contact: 'We review your message and reply to the email address you give us.',
  } satisfies Record<FormType, string>,
  teamBody: {
    introPrefix: 'New ',
    introSuffix: ' from the website',
    metaLabels: {
      reference: 'Reference',
      submitted: 'Submitted',
      page: 'Page',
      consentGiven: 'Consent given',
    },
    consentYesPrefix: 'Yes, ',
    replyLinePrefix: 'Reply to this email to respond directly to ',
    replyLineSuffix: '.',
    attachedPrefix: 'attached: ',
  },
  confirmationBody: {
    greetingPrefix: 'Hello ',
    receivedPrefix: 'Thank you for contacting Balaji Technologies. We have received your ',
    receivedSuffix: '.',
    referenceLabel: 'Your reference number: ',
    referenceHelp: 'Please quote it if you contact us about this.',
    nextHeading: 'What happens next',
    sentHeading: 'What you sent',
    ignoreNote: 'If you did not send this, you can ignore this email.',
    signOffName: 'Balaji Technologies',
  },
  fieldLabels: {
    fullName: 'Full name',
    yourFullName: 'Your full name',
    contactName: 'Contact name',
    email: 'Email address',
    phone: 'Phone',
    trainingOption: 'Which option are you interested in?',
    areaOfInterest: 'Area of interest',
    trainingMessage: 'Anything else we should know?',
    startupName: 'Startup or idea name',
    ideaTitle: 'Idea title',
    referralSource: 'How did you hear about us?',
    ideaSummary: 'Idea summary',
    problem: 'What problem does it solve?',
    targetUsers: 'Target users or customers',
    pitchVideoUrl: 'Pitch video',
    presentation: 'Presentation',
    businessName: 'Business name',
    marketingOption: 'Which engagement are you asking about?',
    marketingMessage: 'What do you want to promote?',
    digitalizationOption: 'Which option do you need?',
    category: 'Product or service category',
    productCount: 'Approximate number of products',
    currentPresence: 'Current online presence',
    digitalizationMessage: 'What do you need help with?',
    topic: 'What is this about?',
    contactMessage: 'Message',
  },
  optionLabels: {
    training: {
      general: 'General Training',
      general_support: 'General Training + Support',
    },
    marketing: {
      undecided: 'Not sure yet — recommend something',
      one_time: 'One-time project',
      m3: '3-month engagement',
      m6: '6-month engagement',
      m8: '8-month engagement',
      m12: '12-month engagement',
    },
    digitalization: {
      ecommerce: 'E-commerce listing support',
      quick_commerce: 'Quick-commerce listing support',
      website: 'Own business website',
      not_sure: 'Not sure yet',
    },
    productCount: {
      '1-10': '1-10',
      '11-50': '11-50',
      '51-200': '51-200',
      '201-1000': '201-1000',
      '1000+': '1000+',
      na: 'Not applicable',
    },
  },
  subjectPrefixes: {
    training: 'Training enquiry',
    startup: 'Startup application',
    marketing: 'Marketing enquiry',
    digitalization: 'Digitalization enquiry',
    contact: 'Contact',
    confirmationPrefix: 'We received your ',
  },
} as const;

export const formApiErrors = {
  validation: 'Please fix the highlighted fields and try again.',
  rejected: 'Your submission could not be sent. Please check your details and submit again.',
  verification:
    'We could not confirm this submission came from a person. Please complete the check and try again.',
  too_large: 'Your presentation is too large. Upload a file of 4 MB or smaller.',
  rate_limited: 'Too many submissions from your connection. Please wait a few minutes and try again.',
  delivery:
    'Your submission was not sent because of a problem on our side. Please try again in a few minutes.',
  network:
    'We could not reach the server. Check your internet connection and try again. Your details are still in the form.',
  errorSummaryTitle: 'Please check the form',
} as const;
