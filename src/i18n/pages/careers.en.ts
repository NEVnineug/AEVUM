/** Careers page — English. Must mirror careers.uk.ts. Roles live in src/data/careers.ts. */
import type careersUk from './careers.uk';

const careers: typeof careersUk = {
  seo: {
    title: 'Careers at AEVUM — engineering jobs | AEVUM',
    description: 'Jobs at AEVUM: mechanics, controls and robotics software. How we work, what we offer and how hiring works.',
  },
  hero: {
    eyebrow: 'Careers',
    title: 'Build robots for real manufacturing',
    lead: 'AEVUM is a small engineering team developing a robotic system for furniture manufacturers. We are looking for people who want to see their drawings and code working on a real shop floor.',
    roles: 'Open positions',
    cv: 'Send your CV',
    stats: [
      { k: 'Areas', v: 'Mechanics · Controls · Software' },
      { k: 'Stage', v: 'Prototype → pilots' },
      { k: 'Format', v: 'Workshop + hybrid' },
    ],
  },
  why: {
    index: '01',
    label: 'Why AEVUM',
    title: 'How we work',
    items: [
      { icon: 'robot', title: 'Real hardware', text: 'You work with a physical prototype: from drawing or code to start-up at a plant.' },
      { icon: 'target', title: 'Impact from day one', text: 'A small team — your decisions go straight into the product instead of getting lost in approvals.' },
      { icon: 'flow', title: 'Close to production', text: 'We test in real workshops and talk to the people who run the machines every day.' },
      { icon: 'shield', title: 'Engineering culture', text: 'We document decisions, test hypotheses and choose based on data, not guesswork.' },
    ],
  },
  roles: {
    index: '02',
    label: 'Jobs',
    title: 'Open positions',
    status: { open: 'Open', soon: 'Soon' },
    tasks: 'What you will do',
    must: 'What matters to us',
    plus: 'Nice to have',
    apply: 'Apply',
    soon: 'Let me know when it opens',
    subject: 'Job application',
    more: 'More about the role',
  },
  offer: {
    index: '03',
    label: 'What we offer',
    title: 'What you get',
    items: [
      'Building a product from scratch — at an early stage of the company',
      'Working with real equipment: workshop, prototype, tests at plants',
      'Hybrid format: workshop and remote work, depending on the role',
      'Pay discussed openly from the very first conversation',
      'The equipment and tools you need for your work',
      'Professional growth: training, industry events, knowledge sharing in the team',
    ],
  },
  process: {
    index: '04',
    label: 'Hiring',
    title: 'How we hire',
    steps: [
      { title: 'Application', text: 'CV, portfolio or links to projects — in any format that suits you.' },
      { title: 'Intro call', text: 'A 30-minute conversation about your experience, our challenges and mutual expectations.' },
      { title: 'Technical conversation', text: 'We discuss a real problem from our project — no speed tests or riddles.' },
      { title: 'Meet the team', text: 'Meet the team and the prototype — at the workshop or online.' },
      { title: 'Offer', text: 'We agree on terms and a start date.' },
    ],
    note: 'We try to reply to every application within 7 business days.',
  },
  open: {
    title: 'Didn’t find your role?',
    text: 'Write to us if you want to join the team: tell us what you can do and what interests you. With your consent, we will keep your application and come back to it when a suitable role opens.',
    cta: 'Send an open application',
    subject: 'Open application',
    privacy: 'By sending your CV you share your personal data with us. How we process it and how long we keep it is explained in the {link}.',
    privacyLink: 'candidates section of our privacy policy',
  },
};

export default careers;
