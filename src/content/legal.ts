export interface LegalBullet {
  readonly label?: string;
  readonly text: string;
}

export interface LegalSubsection {
  readonly heading: string;
  readonly paragraphs?: readonly string[];
  readonly bullets?: readonly LegalBullet[];
}

export interface LegalSection {
  readonly heading: string;
  readonly paragraphs?: readonly string[];
  readonly bullets?: readonly LegalBullet[];
  readonly numberedSteps?: readonly string[];
  readonly subsections?: readonly LegalSubsection[];
  readonly link?: {
    readonly before: string;
    readonly label: string;
    readonly href: string;
    readonly after: string;
  };
}

export const privacyContent = {
  seo: {
    title: 'Privacy policy',
    description:
      'How Balaji Technologies collects, uses, handles and protects personal data under the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025.',
  },
  pendingReviewNotice: {
    title: 'Pending legal review',
    text: 'This policy describes what the website actually does, but it has not yet been reviewed by a legal adviser and does not yet state the governing law or the retention period. Do not treat it as a final legal document.',
  },
  heading: 'Privacy policy',
  lead: 'This policy explains how Balaji Technologies handles the personal data you share through this website and our business communications.',
  metadata: [
    { label: 'Legal structure', value: 'Sole Proprietorship' },
    { label: 'Business location', value: 'Bengaluru, Karnataka, India' },
    { label: 'Effective date', value: 'Upon publication (4 December 2026)' },
    {
      label: 'Applicable legislation',
      value: 'Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025',
    },
  ],
  sections: [
    {
      heading: '1. Introduction and scope',
      paragraphs: [
        'Balaji Technologies ("Balaji Technologies", "we", "our" or "us") is a sole proprietorship operating from Bengaluru, Karnataka, India. We are committed to protecting the privacy and security of personal data belonging to individuals who visit this website, submit enquiries or startup applications, or communicate with us regarding our services.',
        'This Privacy Policy applies to personal data processed through https://balajitechnologies.in, our online enquiry and application forms, and related email or telephone communications under the Digital Personal Data Protection Act, 2023 (DPDPA 2023), the Digital Personal Data Protection Rules, 2025 (DPDP Rules 2025), and other applicable Indian laws.',
      ],
    },
    {
      heading: '2. Key definitions',
      bullets: [
        {
          label: 'Personal Data:',
          text: 'any data about an individual who is identifiable by or in relation to such data.',
        },
        {
          label: 'Data Principal:',
          text: 'the individual to whom the personal data relates.',
        },
        {
          label: 'Data Fiduciary:',
          text: 'the person or entity that determines the purpose and means of processing personal data.',
        },
        {
          label: 'Data Processor:',
          text: 'any person or service provider who processes personal data on behalf of a Data Fiduciary.',
        },
        {
          label: 'Consent:',
          text: 'a free, specific, informed, unconditional and unambiguous indication of an individual’s agreement to the processing of personal data through a clear affirmative action.',
        },
        {
          label: 'Personal Data Breach:',
          text: 'any unauthorised processing or accidental disclosure, acquisition, sharing, alteration, destruction or loss of personal data that compromises its confidentiality, integrity or availability.',
        },
      ],
    },
    {
      heading: '3. Personal data we collect and sources',
      paragraphs: [
        'This website collects only the information you actively enter into our forms, together with direct communications you initiate by email or telephone. There are no user accounts on this site.',
      ],
      subsections: [
        {
          heading: '3.1 Enquiry, training, marketing, digitalization and contact forms',
          bullets: [
            { text: 'Full name or contact name, and business name where requested.' },
            { text: 'Email address and, if provided, telephone number.' },
            { text: 'Selected service option, product/service details and your message.' },
            { text: 'Submission reference number, source page and date/time of consent.' },
          ],
        },
        {
          heading: '3.2 Startup support applications',
          bullets: [
            {
              text: 'Applicant contact details (name, email address, optional phone number), startup or idea name, idea title and summary, problem statement, target users, pitch video link and uploaded presentation file (PDF, PPT or PPTX).',
            },
          ],
        },
        {
          heading: '3.3 Direct communications and technical protection signals',
          bullets: [
            {
              text: 'Information you share directly via email (enquiry@balajitechnologies.com or privacy@balajitechnologies.com) or phone (+91 87620 51703).',
            },
            {
              text: 'Technical browser/connection signals processed strictly on form pages by Cloudflare Turnstile to confirm submissions come from a person rather than automated spam.',
            },
          ],
        },
      ],
    },
    {
      heading: '4. Purposes of processing',
      paragraphs: [
        'We process personal data only for specific, lawful purposes related to our four service areas and website operations:',
      ],
      bullets: [
        {
          label: 'IT Training & Placement Support:',
          text: 'to respond to course enquiries, share programme details and discuss eligibility and placement support scope.',
        },
        {
          label: 'Startup Support:',
          text: 'to review submitted ideas, pitch videos and presentations against internal criteria and contact applicants about the outcome.',
        },
        {
          label: 'Marketing Support:',
          text: 'to understand promotion goals and prepare written scopes and commercial proposals for one-time or ongoing engagements.',
        },
        {
          label: 'Business Digitalization & E-commerce:',
          text: 'to assess listing or website needs and advise on marketplace, quick-commerce or custom website onboarding.',
        },
        {
          label: 'General enquiries and security:',
          text: 'to reply to contact messages, handle data/privacy requests, and protect the website against automated abuse.',
        },
      ],
    },
    {
      heading: '5. Lawful basis, consent management and withdrawal',
      paragraphs: [
        'We process personal data in accordance with the DPDPA 2023 based on your free, specific, informed and unambiguous consent provided when submitting a form, for certain legitimate uses recognised under Section 7 of the Act, or where required to comply with applicable Indian law.',
        'You may withdraw your consent at any time by writing to privacy@balajitechnologies.com and quoting your reference number where available. Withdrawal does not affect lawful processing carried out before withdrawal, and may mean we can no longer respond to or continue an active enquiry.',
      ],
    },
    {
      heading: '6. How data is handled and third-party service providers',
      paragraphs: [
        'When you submit a form on this website, your submission is validated by our server and delivered directly to our team’s private inbox. Form submissions are not stored in a website database, and we do not sell or rent personal data to any third party.',
        'We use the following technical service providers strictly to operate this website and deliver form submissions:',
      ],
      bullets: [
        {
          label: 'Vercel:',
          text: 'website hosting and server execution for delivering pages and processing form requests.',
        },
        {
          label: 'Resend:',
          text: 'transactional email delivery to send form submissions (and optional visitor confirmations) to our inbox.',
        },
        {
          label: 'Cloudflare Turnstile:',
          text: 'bot and spam verification operating only on pages containing a form.',
        },
      ],
    },
    {
      heading: '7. Data processing on behalf of clients',
      paragraphs: [
        'When delivering custom website or digitalization work under a separate written agreement, a client may act as Data Fiduciary and Balaji Technologies as Data Processor. In those engagements, data is handled strictly under the client’s documented instructions, access is limited to authorised personnel, and data is returned or deleted according to contract terms and applicable law.',
      ],
    },
    {
      heading: '8. Data retention and deletion',
      paragraphs: [
        'We follow a limited retention practice. Submissions received in our team inbox are kept only for as long as reasonably necessary to respond to your enquiry, complete an application review, or fulfil an agreed business engagement, unless longer retention is required by legal, accounting or regulatory obligations.',
        'Once no longer required for those purposes, records are deleted from our inbox. You may also request deletion of your submission at any time.',
      ],
    },
    {
      heading: '9. Security safeguards and personal data breach management',
      paragraphs: [
        'We apply technical and organisational safeguards to protect personal data, including HTTPS transport encryption, strict security headers, server-only credential storage, input validation, HTML escaping of email payloads, and restricted inbox access.',
        'In the event of a suspected or confirmed personal data breach, Balaji Technologies will contain and investigate the incident, maintain incident records, inform affected individuals and notify the Data Protection Board of India within applicable prescribed timelines where required by law.',
      ],
    },
    {
      heading: '10. Your rights and grievance redressal',
      paragraphs: [
        'Subject to the applicable provisions of the DPDPA 2023 and DPDP Rules 2025, Data Principals have the right to request access to information about personal data processed, seek correction, completion, updating or erasure of personal data, raise grievances regarding processing, and nominate another person to exercise rights in the event of death or incapacity.',
        'To exercise any of these rights or raise a grievance, email privacy@balajitechnologies.com (quoting your reference number, e.g. TRN-XXXX-XXXXXX, if you have one). If your grievance is not resolved to your satisfaction, you may pursue remedies available under the DPDPA 2023, including approaching the Data Protection Board of India.',
      ],
    },
    {
      heading: '11. Children’s personal data',
      paragraphs: [
        'This website and our services are intended for individuals aged eighteen (18) years and above. We do not knowingly collect personal data from children under 18. If we learn that personal data of a child has been provided without verifiable parental consent, we will delete it promptly in accordance with applicable law.',
      ],
    },
    {
      heading: '12. Cookies, tracking and external links',
      paragraphs: [
        'This website sets no cookies of its own and uses no analytics, advertising or behavioural tracking scripts. Cloudflare Turnstile runs only on form pages and may evaluate technical browser signals strictly for spam prevention.',
        'Links to external websites are governed by those websites’ own privacy policies; we are not responsible for their content or data practices.',
      ],
    },
    {
      heading: '13. Changes to this policy and contact details',
      paragraphs: [
        'We may update this Privacy Policy as our operations or legal requirements evolve. Any revision will be published on this page with an updated review date.',
        'Data Fiduciary & Grievance Contact: Founder and Proprietor, Balaji Technologies (Sole Proprietorship), Bengaluru, Karnataka, India — Email: privacy@balajitechnologies.com | Phone: +91 87620 51703.',
      ],
    },
  ] satisfies readonly LegalSection[],
  termsLinkLabel: 'Read our terms of service',
  termsLinkHref: '/terms',
} as const;

export const termsContent = {
  seo: {
    title: 'Terms of service',
    description:
      'Terms and conditions governing use of balajitechnologies.in and submitting enquiries or startup applications to Balaji Technologies.',
  },
  pendingReviewNotice: {
    title: 'Pending legal review',
    text: 'These terms have not yet been reviewed by a legal adviser and do not yet state the governing law, dispute process, or the full service terms for each offering. They are published so the site is not silent on the subject, not as a final agreement.',
  },
  heading: 'Terms of service',
  lead: 'These Terms and Conditions govern your access to balajitechnologies.in and any enquiry or startup application you send through it.',
  metadata: [
    { label: 'Contracting entity', value: 'Balaji Technologies (Sole Proprietorship)' },
    { label: 'Jurisdiction', value: 'Bengaluru, Karnataka, India' },
    { label: 'Effective date', value: 'Upon publication (4 December 2026)' },
    { label: 'Enquiry email', value: 'enquiry@balajitechnologies.com' },
  ],
  sections: [
    {
      heading: '1. Introduction and eligibility',
      paragraphs: [
        'Balaji Technologies ("Balaji Technologies", "we", "our" or "us") operates as a sole proprietorship in Bengaluru, Karnataka, India. By accessing https://balajitechnologies.in or submitting any form, you confirm that you are at least eighteen (18) years of age, have legal capacity, will provide accurate information, and agree to these Terms. If you do not agree, please discontinue using the website.',
      ],
    },
    {
      heading: '2. What this website is and scope of services',
      paragraphs: [
        'This website is an informational and enquiry platform covering four service areas: IT Training & Placement Support, Startup Support, Marketing Support, and Business Digitalization & E-commerce. Nothing on this site constitutes a binding offer, and submitting an enquiry or application does not create a contract, partnership or client relationship.',
      ],
    },
    {
      heading: '3. Enquiries, pricing and written agreements',
      paragraphs: [
        'No prices are published on this site because requirements vary. Where we proceed with any paid training, marketing, or digitalization engagement, the exact deliverables, timelines, fees, applicable taxes, payment milestones, revision limits, and cancellation or refund terms are agreed separately in writing before work begins. Where a written proposal or service agreement exists, its specific terms prevail over these general website Terms.',
        'Timelines depend on timely client inputs, approvals and external platform dependencies; we are not responsible for delays caused by incomplete inputs or delayed client approvals.',
      ],
    },
    {
      heading: '4. What we do not guarantee',
      paragraphs: [
        'We want expectations to remain unambiguous across every service we offer:',
      ],
      bullets: [
        {
          label: 'Employment and training outcomes:',
          text: 'IT training and placement support help you prepare and apply. Enrolment or enquiry does not guarantee a job, interview, placement or specific salary; employers make hiring decisions independently.',
        },
        {
          label: 'Startup selection or funding:',
          text: 'Submitting an application or pitch deck does not guarantee shortlisting, mentorship support, funding or investor introductions.',
        },
        {
          label: 'Marketing performance:',
          text: 'We deliver agreed marketing work professionally, but we do not guarantee specific sales, revenue, lead counts, search rankings, follower growth or ad conversions.',
        },
        {
          label: 'Marketplace and quick-commerce acceptance:',
          text: 'We help prepare listings and onboarding material, but each marketplace or quick-commerce platform applies its own eligibility criteria and approval process. Balaji Technologies is independent and is not affiliated with, endorsed by, or an agent of any third-party marketplace.',
        },
      ],
    },
    {
      heading: '5. Your idea, intellectual property and confidentiality',
      paragraphs: [
        'Anything you submit in a startup application or enquiry stays yours. Submitting an idea, pitch video or presentation does not transfer intellectual property, ownership, equity or revenue share to Balaji Technologies. You remain responsible for ensuring you have the right to share all submitted materials, including any third-party content.',
        'If you require a non-disclosure agreement (NDA) before sharing confidential business material, let us know via our contact channels before submitting. Both parties agree to treat non-public project information shared during engagements responsibly and not disclose it to unauthorised persons unless required by law.',
        'Website content, brand marks, graphics, layouts and code published on balajitechnologies.in belong to Balaji Technologies (excluding third-party open-source or licensed components) and may not be copied or redistributed commercially without prior written permission. Ownership of client project deliverables is governed by the applicable written agreement.',
      ],
    },
    {
      heading: '6. Acceptable use and website availability',
      paragraphs: [
        'You agree not to submit unlawful, misleading, defamatory or malicious content, attempt unauthorised access to site systems or forms, bypass security/anti-spam controls, or send automated or bulk submissions. We reserve the right to block abusive traffic or decline unverified submissions.',
        'We aim to keep the site reliable but provide it on an "as available" basis without guaranteeing uninterrupted availability or error-free operation. If a form submission fails to reach our inbox, you will see an error rather than a false success screen; a reference number is shown only once team delivery succeeds.',
      ],
    },
    {
      heading: '7. Third-party infrastructure and external links',
      paragraphs: [
        'Our website and engagements rely on third-party infrastructure providers (such as Vercel, Resend and Cloudflare Turnstile) and may link to external websites or client-chosen platforms. External platforms operate under their own terms and privacy policies outside our control.',
      ],
    },
    {
      heading: '8. Privacy and personal data',
      link: {
        before: 'Personal data submitted through this site is handled in accordance with our ',
        label: 'Privacy Policy',
        href: '/privacy',
        after: ' at https://balajitechnologies.in/privacy.',
      },
    },
    {
      heading: '9. Limitation of liability, indemnity and force majeure',
      paragraphs: [
        'To the fullest extent permitted by applicable Indian law, Balaji Technologies shall not be liable for indirect, incidental or consequential losses, loss of profits, loss of data or business interruption arising from use of this informational website or third-party platform decisions. Nothing in these Terms excludes liability that cannot legally be excluded under Indian law.',
        'You agree to remain responsible for claims or losses directly resulting from your unlawful use of this website, unauthorised submission of third-party materials, or material breach of these Terms, except to the extent caused by our own negligence or breach.',
        'Neither party is liable for delays caused by events beyond reasonable control, including network or cloud outages, cyber incidents, power disruptions, natural disasters or government restrictions.',
      ],
    },
    {
      heading: '10. Governing law, severability and updates',
      paragraphs: [
        'These Terms are governed by the laws of India, and courts of competent jurisdiction in Bengaluru, Karnataka, India shall have jurisdiction over disputes arising from them. If any provision is held invalid or unenforceable, the remaining provisions continue in full force.',
        'We may update these Terms from time to time by publishing the revised version on this page with an updated review date.',
      ],
    },
    {
      heading: '11. Contact information',
      paragraphs: [
        'Balaji Technologies (Sole Proprietorship), Bengaluru, Karnataka, India — General enquiries: enquiry@balajitechnologies.com | Privacy queries: privacy@balajitechnologies.com | Phone: +91 87620 51703.',
      ],
    },
  ] satisfies readonly LegalSection[],
  privacyLinkLabel: 'Read our privacy policy',
  privacyLinkHref: '/privacy',
} as const;
