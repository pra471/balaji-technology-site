export const privacyContent = {
  seo: {
    title: 'Privacy policy',
    description:
      'What this website collects, why, how it is handled, and how to ask for it to be removed.',
  },
  pendingReviewNotice: {
    title: 'Pending legal review',
    text: 'This policy describes what the website actually does, but it has not yet been reviewed by a legal adviser and does not yet state the governing law or the retention period. Do not treat it as a final legal document.',
  },
  heading: 'Privacy policy',
  lead: 'This policy explains how this website handles the information you send it.',
  sections: {
    whatWeCollect: {
      heading: 'What we collect',
      intro: 'We collect only what you type into a form.',
      bullets: [
        {
          label: 'Enquiry and contact forms:',
          text: 'your name, email address and, if you give it, your phone number; your business name, where the form asks for it; the service or option you selected; the message or details you wrote; which page you submitted from; and the date and time you gave consent.',
        },
        {
          label: 'Startup applications:',
          text: 'everything above, plus your startup or idea name, title and summary; the problem you are solving and your target users; the presentation file you upload; and the pitch video link you provide.',
        },
      ],
    },
    howHandled: {
      heading: 'How it is handled',
      paragraph:
        "When you submit a form, the details are sent by email to our team's private inbox. They are not stored in a database on this website. If confirmation emails are enabled, we also send you an email with your reference number.",
      providersIntro: 'We use two service providers to run the forms:',
      providers: [
        'Resend, to deliver form emails.',
        'Cloudflare Turnstile, to check that a submission comes from a person and not an automated program. Turnstile runs only on pages with a form.',
      ],
    },
    whyWeCollect: {
      heading: 'Why we collect it',
      text: 'To read your request, assess it, and reply to you. That is the whole purpose. We do not use your details for unrelated marketing, and we do not sell or rent them to anyone.',
    },
    whoCanSee: {
      heading: 'Who can see it',
      text: 'Only members of our team who handle enquiries. Startup applications and presentations are seen only by the team reviewing applications.',
    },
    howLongWeKeep: {
      heading: 'How long we keep it',
      pendingText:
        'Our retention period has not been finalised. Until it is published here, we keep submissions only as long as needed to handle your request, and you can ask us to delete yours at any time.',
    },
    yourChoices: {
      heading: 'Your choices',
      intro:
        'You can ask what we hold about you, and ask us to correct or delete it. Quote your reference number so we can find the right record.',
      pendingContactText:
        'A dedicated privacy contact address has not been published yet. In the meantime, use the contact form and choose "Data request" as the topic.',
    },
    cookiesAndTracking: {
      heading: 'Cookies and tracking',
      text: 'This website sets no cookies of its own and uses no analytics or advertising trackers. Cloudflare Turnstile, used on form pages to prevent spam, may process technical information about your browser for that purpose only.',
    },
    changes: {
      heading: 'Changes to this policy',
      text: 'When this policy is reviewed, this page will be updated and the date above will change.',
    },
  },
  termsLinkLabel: 'Read our terms of service',
  termsLinkHref: '/terms',
} as const;

export const termsContent = {
  seo: {
    title: 'Terms of service',
    description: 'The terms that apply to using this website and sending an enquiry or application.',
  },
  pendingReviewNotice: {
    title: 'Pending legal review',
    text: 'These terms have not yet been reviewed by a legal adviser and do not yet state the governing law, dispute process, or the full service terms for each offering. They are published so the site is not silent on the subject, not as a final agreement.',
  },
  heading: 'Terms of service',
  lead: 'These terms cover using this website and sending us an enquiry or application.',
  sections: {
    whatThisSiteIs: {
      heading: 'What this website is',
      text: 'This site describes services and lets you ask about them. The content is informational. It is not an offer, and submitting a form does not create a contract between us.',
    },
    pricingAndScope: {
      heading: 'Pricing and scope',
      text: 'No prices are published on this site because they are confirmed individually. The scope of any engagement, what it costs, and what it excludes are agreed with you in writing before work starts.',
    },
    whatWeDoNotGuarantee: {
      heading: 'What we do not guarantee',
      intro: 'We want this to be unambiguous, because this sector is full of claims that are not kept.',
      bullets: [
        {
          label: 'Employment.',
          text: 'Training and placement support help you prepare and apply. We do not guarantee a job, an interview, or any salary. Employers decide who they hire.',
        },
        {
          label: 'Selection or funding for a startup.',
          text: 'Submitting an application does not guarantee that it will be shortlisted or supported, and does not entitle you to funding or introductions.',
        },
        {
          label: 'Marketing results.',
          text: 'We deliver the agreed work. We do not guarantee sales, revenue, reach or rankings.',
        },
        {
          label: 'Marketplace acceptance.',
          text: 'We support your listing application. Each platform applies its own eligibility rules and makes its own decision. We are not affiliated with or an agent of any platform.',
        },
      ],
    },
    yourIdeaAndContent: {
      heading: 'Your idea and your content',
      paragraphs: [
        'Anything you submit stays yours. Sending us an application does not transfer ownership, intellectual property, equity or any share in your business, and it does not create a partnership or investment arrangement. If you need a confidentiality agreement in place before you share something, tell us before you submit.',
        'You are responsible for having the right to share what you send us — including any material in a presentation or pitch video that belongs to someone else.',
      ],
    },
    acceptableUse: {
      heading: 'Acceptable use',
      text: 'Do not use the forms to send unlawful, misleading or malicious content, to impersonate someone else, or to send automated or bulk submissions. We use spam protection and may decline to act on a submission.',
    },
    availability: {
      heading: 'Availability',
      text: 'We aim to keep the site available but do not guarantee uninterrupted service. If a submission fails, you will see an error rather than a false confirmation. If you saw a reference number, your submission was sent.',
    },
    yourData: {
      heading: 'Your data',
      beforeLink: 'How we handle what you send is described in our ',
      linkLabel: 'privacy policy',
      linkHref: '/privacy',
      afterLink: '.',
    },
    whoYouAreDealingWith: {
      heading: 'Who you are dealing with',
      pendingText:
        'The registered business name and governing jurisdiction have not been published yet. They will be stated here, and any engagement agreement will name the contracting entity explicitly.',
    },
  },
  privacyLinkLabel: 'Read our privacy policy',
  privacyLinkHref: '/privacy',
} as const;
