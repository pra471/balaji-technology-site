export const aboutContent = {
  seo: {
    title: 'About us',
    description: 'Who we work with, how we work, and what we will and will not claim.',
  },
  hero: {
    heading: 'About us',
    text: 'We work with two kinds of people: individuals building a career in IT, and business owners trying to start, promote or digitalize what they do.',
  },
  whatWeDo: {
    heading: 'What we do',
    paragraphs: [
      'We help people build IT careers and help businesses start, market and digitalize.',
      'Those needs look different on the surface but share a shape: someone has a goal, is missing a specific capability, and needs a structured process rather than general advice. We provide the process.',
    ],
  },
  howWeWork: {
    heading: 'How we work',
    items: [
      {
        title: 'We say what we can actually deliver',
        text: 'Training, review, marketing execution and build work are things we control. Hiring decisions, funding decisions and marketplace approvals are not. We draw that line clearly rather than blurring it in marketing copy.',
      },
      {
        title: 'Scope and price before work',
        text: 'You get the scope and the cost in writing before anything starts. Nothing on this site is an offer until we have confirmed it with you directly.',
      },
      {
        title: 'Your information stays yours',
        text: "We collect only what we need to answer your request. Submissions go only to our team's inbox, and internal notes are never shared outside the team.",
      },
      {
        title: 'A real person reads every submission',
        text: 'Forms are not a filter that discards most of what arrives. Every enquiry and application is read, and every applicant hears the outcome.',
      },
    ],
  },
  companyDetails: {
    heading: 'Company details',
    intro: 'We publish verifiable facts about the organisation here rather than claims we cannot support.',
    registration: {
      title: 'Registration',
      labels: {
        entityName: 'Registered name',
        registrationNumber: 'Registration number',
        jurisdiction: 'Jurisdiction',
      },
      pendingText:
        'Our registered business name, registration number and jurisdiction are not shown because they have not been confirmed for publication. We will add them here, and to the privacy policy and terms, once they are.',
    },
    team: {
      title: 'Team',
      text: 'We do not list team members, credentials or client names on this site because none have been supplied for publication. We would rather show nothing than show something unverified.',
    },
  },
} as const;
