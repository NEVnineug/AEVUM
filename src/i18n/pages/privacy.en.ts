/** Privacy policy — English. Must mirror privacy.uk.ts (same placeholders and block structure). */
import type privacyUk from './privacy.uk';

const privacy: typeof privacyUk = {
  seo: {
    title: 'Privacy Policy | AEVUM',
    description: 'How AEVUM collects, uses, stores and protects the personal data of website visitors, customers, partners and job candidates, and what rights you have.',
  },
  title: 'Privacy Policy',
  updated: 'Version of 5 December 2026',
  intro: 'We respect your privacy and collect only the data we genuinely need to reply to you, work together and improve the website. Below we explain, in detail and in plain language, what we do with your data and how you can control it.',
  summaryTitle: 'In short',
  summary: [
    'We collect only what you give us in a form, an email or a CV, plus minimal technical data.',
    'We use your data to reply to you, prepare an offer, run a pilot or consider your application.',
    'We do not sell data or send newsletters without your separate consent.',
    'Analytics runs only if you have agreed to it in the cookie banner.',
    'You can ask us at any time to access, correct or delete your data — write to {email}.',
  ],
  tocTitle: 'Contents',
  placeholders: {
    legalName: '[full legal name]',
    legalId: '[company registration code]',
    legalAddress: '[registered address]',
  },
  sections: [
    {
      id: 'general',
      h: 'General provisions',
      body: [
        'This Privacy Policy (the “Policy”) explains what personal data AEVUM collects, for what purposes and on what legal grounds, to whom we may disclose it, how long we keep it and what rights you have.',
        'This Policy has been prepared in accordance with the Constitution of Ukraine, Law of Ukraine No. 2297-VI “On Personal Data Protection” of 1 June 2010 and other Ukrainian legislation. As the website is also addressed to visitors and companies from European Union member states, we comply with the EU General Data Protection Regulation 2016/679 (GDPR) to the extent it applies to us.',
        'This Policy covers the website {site} (all language versions) and the enquiries you send us through the website, by email or via messengers linked from the website.',
        'You give consent to the processing of your enquiry data separately, by ticking the box in the form, and consent to analytics cookies in the cookie banner.',
      ],
    },
    {
      id: 'controller',
      h: 'Who processes your data',
      body: [
        'The controller of your personal data is {legalName}, registration code {legalId}, registered address: {legalAddress} (“AEVUM”, “we”).',
        'For any questions about personal data, please write to {email}, ideally with the subject line “Personal data”.',
      ],
    },
    {
      id: 'data',
      h: 'What data we collect',
      body: [
        'We collect only the data needed for the purposes described in this Policy. What we collect depends on how you interact with us:',
        {
          table: {
            head: ['Situation', 'Data', 'Source'],
            rows: [
              ['Enquiry via the website form', 'Full name, company, position, country, email, phone, enquiry topic, number of machines, message text; site language and the page the enquiry was sent from', 'You'],
              ['Email or messenger correspondence', 'Email address or messenger ID, name, content of messages and attachments', 'You'],
              ['Pilot program, negotiations, contracts', 'Contact details and positions of company representatives, information about production that you provide', 'You or your company'],
              ['Job application', 'CV, contact details, education and experience, portfolio and any other data you choose to share', 'You; public profiles you link to'],
              ['Visiting the website', 'IP address, browser and device type, date and time of the request, requested page — in the hosting provider’s technical logs', 'Automatically'],
              ['Analytics (only with your consent)', 'Pseudonymous cookie identifier, pages viewed, referral sources, device type, approximate location (country, city)', 'Automatically, after consent'],
            ],
          },
        },
        'We do not ask for or collect special categories of data — about health, racial or ethnic origin, political, religious or philosophical beliefs, trade union membership, etc. Please do not include them in forms, emails or CVs.',
        'The cost calculator and the self-check on the pilot program page work only in your browser: the values you enter there are not sent to us or stored.',
      ],
    },
    {
      id: 'purposes',
      h: 'Purposes and legal grounds',
      body: [
        'We process data only for specific purposes and only where we have a legal ground under Article 11 of the Law of Ukraine “On Personal Data Protection” and Article 6 GDPR:',
        {
          table: {
            head: ['Purpose', 'Ground under Ukrainian law', 'Ground under GDPR'],
            rows: [
              ['Replying to an enquiry, preparing an offer, a demo or a pilot', 'Consent; steps prior to entering into a transaction at your request', 'Consent — Art. 6(1)(a); pre-contractual steps at your request — Art. 6(1)(b)'],
              ['Business correspondence with company representatives, negotiations, entering into and performing contracts (including pilot agreements)', 'Entering into and performing a transaction; legitimate interest', 'Contract — Art. 6(1)(b); legitimate interest in business communication — Art. 6(1)(f)'],
              ['Considering job candidates', 'Consent; steps prior to entering into a contract', 'Art. 6(1)(a); Art. 6(1)(b)'],
              ['Keeping CVs for future vacancies', 'Consent', 'Art. 6(1)(a)'],
              ['Operating and securing the website (technical logs)', 'Legitimate interest', 'Art. 6(1)(f)'],
              ['Visitor analytics to improve the website', 'Consent', 'Art. 6(1)(a)'],
              ['Complying with the law, defending our rights in a dispute', 'Obligation under law; legitimate interest', 'Art. 6(1)(c); Art. 6(1)(f)'],
            ],
          },
        },
        'Where we rely on legitimate interest, we balance it against your rights and interests and do not process data where your interests prevail. You may object to such processing — see “Your rights”.',
        'We do not use your data for marketing emails without separate consent, we do not sell it, and we do not make decisions about you based solely on automated processing (including profiling) that produce legal effects or similarly significantly affect you.',
      ],
    },
    {
      id: 'consent',
      h: 'Consent and withdrawal',
      body: [
        'Providing data is voluntary. Required form fields are marked; without them we cannot process an enquiry through the form, but you can always write to us directly at {email}.',
        'You consent to the processing of enquiry data by ticking the box in the form, and to analytics cookies in the cookie banner; refusing does not affect how the website works.',
        'You can withdraw your consent at any time by writing to {email} or, for cookies, by clearing the site data in your browser settings. Withdrawal does not affect the lawfulness of processing carried out before it.',
      ],
    },
    {
      id: 'recipients',
      h: 'Who we may share data with',
      body: [
        'We do not sell or rent out personal data. Access is limited to AEVUM team members and contractors who need it for their work and are bound by confidentiality.',
        'To run the website and communicate with you, we use service providers that process data on our behalf (processors) or as independent controllers:',
        {
          table: {
            head: ['Category', 'Purpose', 'Note'],
            rows: [
              ['Website hosting', 'Hosting the website, technical visit logs', 'At the time of this version — GitHub Pages (GitHub, Inc., USA). GitHub logs visitors’ IP addresses for security purposes.'],
              ['Enquiry delivery', 'Delivering enquiries from the website to us', 'Depending on the website settings — a form-processing service or your own email provider (when the enquiry is prepared as an email in your mail app)'],
              ['Email and messengers', 'Receiving enquiries and corresponding with you', 'Corporate email providers; Telegram — for internal notifications about new enquiries and for chats if you message us there'],
              ['Analytics', 'Visitor statistics — only with your consent', 'Google Analytics 4 (Google Ireland Limited / Google LLC), if analytics is enabled on the website'],
              ['Professional advisers', 'Legal, accounting and audit services', 'Only to the extent necessary and under confidentiality'],
            ],
          },
        },
        'We may disclose data to public authorities, courts or law enforcement — only on a legal basis and to the extent required by law.',
        'In the event of a reorganisation, investment or sale of the business, data may pass to a successor who will be bound by this Policy.',
        'We will provide an up-to-date list of service providers on request.',
      ],
    },
    {
      id: 'transfer',
      h: 'International transfers',
      body: [
        'Some providers (including GitHub and Google) process data on servers outside Ukraine and the European Economic Area, including in the USA.',
        'We transfer data abroad in accordance with Article 29 of the Law of Ukraine “On Personal Data Protection” and Chapter V GDPR: to countries that ensure an adequate level of data protection, or subject to appropriate safeguards — in particular the provider’s certification under the EU-U.S. Data Privacy Framework or Standard Contractual Clauses approved by the European Commission — or on the basis of your consent.',
        'Information about the relevant safeguards is available on request.',
      ],
    },
    {
      id: 'retention',
      h: 'How long we keep data',
      body: [
        'We keep data no longer than necessary for the purposes of processing:',
        {
          table: {
            head: ['Data', 'Retention period'],
            rows: [
              ['Enquiries and business correspondence', 'No longer than 3 years from the last contact, unless a contract has been concluded between us'],
              ['Data under contracts (including pilot agreements)', 'The term of the contract and thereafter the period for which the law requires documents to be kept, or the limitation period'],
              ['Candidates’ CVs', 'Until the selection is completed; with your consent — up to 12 months for other vacancies'],
              ['Hosting technical logs', 'In line with the hosting provider’s policy'],
              ['Google Analytics data', 'No longer than 14 months'],
              ['Analytics cookies in your browser', 'Up to 2 years or until you delete them'],
            ],
          },
        },
        'After the retention period we delete or anonymise the data. We may keep it longer only where required by law or where it is needed to defend our rights in a dispute.',
      ],
    },
    {
      id: 'security',
      h: 'How we protect data',
      body: [
        'We take organisational and technical measures to prevent loss, destruction, alteration, unauthorised access to or disclosure of data:',
        {
          list: [
            'the website works over a secure HTTPS connection;',
            'only team members who need it for their work have access to enquiries and correspondence;',
            'service accounts are protected with strong passwords and, where available, two-factor authentication;',
            'we choose providers that ensure an adequate level of data protection;',
            'we do not collect more data than needed and delete data we no longer need in good time.',
          ],
        },
        'If a security breach occurs that poses a risk to your rights, we will take steps to address it and notify you and, where required by law, the supervisory authority.',
      ],
    },
    {
      id: 'rights',
      h: 'Your rights',
      body: [
        'Under Article 8 of the Law of Ukraine “On Personal Data Protection” and Articles 15–22 GDPR you have the right to:',
        {
          list: [
            'know what data of yours we process, for what purpose, where it came from, where it is stored and to whom it is disclosed;',
            'access your data and receive a copy;',
            'have inaccurate or incomplete data corrected;',
            'have your data erased where there is no ground for processing it;',
            'restrict processing;',
            'object to processing based on legitimate interest;',
            'receive the data you provided in a structured, machine-readable format and transmit it to another controller;',
            'withdraw consent at any time;',
            'not be subject to a decision based solely on automated processing;',
            'be protected against unlawful processing and accidental loss, destruction or damage of data;',
            'lodge a complaint with a supervisory authority or a court.',
          ],
        },
        'To exercise your rights, write to {email}. We may ask you to confirm your identity so that we do not disclose your data to someone else. We respond without undue delay — within one month of receiving the request and in any case within 30 calendar days. Requests are handled free of charge.',
      ],
    },
    {
      id: 'complaints',
      h: 'How to complain',
      body: [
        'If you believe we are infringing your rights, please write to us first — we will try to resolve the matter quickly. You also have the right to contact:',
        {
          list: [
            'in Ukraine — the Ukrainian Parliament Commissioner for Human Rights (ombudsman.gov.ua, hotline 0 800 50 17 20);',
            'in EU member states — the data protection supervisory authority in the country of your habitual residence, place of work or place of the alleged infringement;',
            'a court.',
          ],
        },
      ],
    },
    {
      id: 'cookies',
      h: 'Cookies and browser storage',
      body: [
        'Cookies are small files a website stores in your browser. Similar technologies are localStorage and sessionStorage. We use them minimally:',
        {
          table: {
            head: ['Name', 'Type', 'Purpose', 'Duration'],
            rows: [
              ['aevum-consent', 'localStorage · necessary', 'Stores your choice about analytics cookies', 'Until you clear the site data'],
              ['aevum-theme', 'localStorage · functional', 'Remembers the light or dark theme you chose', 'Until you clear the site data'],
              ['aevum-form-draft:*', 'sessionStorage · functional', 'Draft of the form you are filling in, so the text is not lost if the page reloads', 'Until the tab is closed'],
              ['aevum-lang-scroll, aevum-vt-pre', 'sessionStorage · technical', 'Keeps your place on the page when switching language and enables smooth page transitions', 'A few seconds, at most until the tab is closed'],
              ['_ga, _ga_*', 'Google Analytics cookie · analytics', 'Distinguishes visitors for statistics — only after your consent', 'Up to 2 years'],
            ],
          },
        },
        'Browser storage entries stay on your device and are not sent to us. Necessary, functional and technical entries do not require consent because they enable features you use yourself. The form draft may contain data you have entered, but it is kept only in your browser and disappears when you close the tab.',
        'If analytics is enabled on the website, Google Analytics cookies are set only after you consent in the banner, with IP anonymisation. You can change your decision by clearing the site data in your browser settings — the banner will then appear again.',
        'The website does not use advertising cookies and does not load third-party fonts, videos or social media widgets: all fonts are hosted on our website.',
      ],
    },
    {
      id: 'candidates',
      h: 'For job candidates',
      body: [
        {
          list: [
            'We use the CV and other data you send in response to a vacancy or as an open application only to assess your candidacy and contact you about work.',
            'Please do not include passport details, tax identification numbers, copies of documents, health information or marital status in your CV — they are not needed for selection.',
            'We may look at your public professional profiles (for example, LinkedIn or GitHub) if you link to them.',
            'Once selection is completed we delete your CV unless you have agreed that we keep it for other vacancies (up to 12 months). You can withdraw this consent at any time.',
          ],
        },
      ],
    },
    {
      id: 'links',
      h: 'Third-party websites and services',
      body: [
        'The website contains links to third-party resources such as LinkedIn, Telegram or email services. When you follow them, the privacy policies of those services apply; we do not control how they process data.',
      ],
    },
    {
      id: 'children',
      h: 'Children',
      body: [
        'The website is intended for companies and professionals and is not directed at people under 16. We do not knowingly collect children’s data. If you believe a child has sent us their data, please write to us and we will delete it.',
      ],
    },
    {
      id: 'changes',
      h: 'Changes to this Policy',
      body: [
        'We may update this Policy — for example, following changes in the law or new website features. A new version takes effect when it is published on this page; the version date is shown at the top. We will additionally notify you of material changes concerning data you have already provided if we have your contact details.',
      ],
    },
    {
      id: 'contacts',
      h: 'Contact',
      body: [
        '{legalName}, registration code {legalId}, {legalAddress}.',
        'Email for personal data questions: {email}.',
        'This Policy is available in Ukrainian and English. In case of any discrepancy, the Ukrainian version prevails.',
      ],
    },
  ],
};

export default privacy;
