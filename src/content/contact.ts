export const contactContent = {
  seo: {
    title: 'Contact',
    description:
      'Send us a message about training, startup support, marketing or digitalization. We reply to the email address you provide.',
  },
  hero: {
    heading: 'Get in touch',
    text: 'Tell us what you are trying to do. If we are not the right fit, we will say so rather than waste your time.',
  },
  leftColumn: {
    heading: 'How to reach us',
    pendingDirectContact: {
      title: 'Direct contact details pending',
      text: 'Our phone number, email address and office details are not published yet. The form is the fastest way to reach us and every message is read by a member of the team.',
    },
    whatHappensNext: {
      title: 'What happens next',
      text: 'We review your message and reply to the email address you give us. If your request relates to a specific service, it helps to say which one.',
    },
    yourDetails: {
      title: 'Your details',
      baseText:
        'We use what you send only to respond to this enquiry. We do not sell or share your information for unrelated purposes.',
      retentionPendingText:
        'Records are retained only as long as reasonably necessary to handle your request, as explained in our privacy policy.',
    },
  },
  formSection: {
    heading: 'Send us a message',
    text: 'Tell us what you need. We read every message and reply to the email address you give us.',
    submitLabel: 'Send message',
    topicOptions: [
      { value: 'General question', label: 'General question' },
      { value: 'Training & Placement', label: 'Training & Placement' },
      { value: 'Startup Support', label: 'Startup Support' },
      { value: 'Marketing Support', label: 'Marketing Support' },
      { value: 'Digitalization', label: 'Digitalization' },
      { value: 'Data request', label: 'Data request' },
      { value: 'Something else', label: 'Something else' },
    ],
  },
} as const;
