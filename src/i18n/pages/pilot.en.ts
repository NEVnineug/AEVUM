/** Pilot program page — English. Must mirror pilot.uk.ts. */
import type pilotUk from './pilot.uk';

const pilot: typeof pilotUk = {
  seo: {
    title: 'AEVUM Edge Pilot Program | AEVUM',
    description: 'Test AEVUM Edge robotic panel feeding at your own plant: what partners get, site requirements, pilot stages, terms and other ways to work with us.',
  },
  hero: {
    eyebrow: 'Pilot program',
    title: 'Test AEVUM Edge at your own plant',
    lead: 'We are looking for furniture manufacturers to be the first to install the system on a real production line. You get early access to the technology and a say in the final design; we get real shop-floor experience.',
    apply: 'Apply for the pilot',
    terms: 'Terms of participation',
    facts: [
      { k: 'Format', v: 'At your production site' },
      { k: 'Stages', v: '6 — from first call to results' },
      { k: 'First wave', v: 'Limited number of places' },
    ],
  },
  benefits: {
    index: '01',
    label: 'For partners',
    title: 'What you get',
    items: [
      { icon: 'robot', title: 'Early access to the technology', text: 'The system runs at your site before it goes on sale.' },
      { icon: 'target', title: 'Tuned to your process', text: 'We adapt the gripper, work area and feeding scenario to your panels and machine.' },
      { icon: 'gauge', title: 'Measured impact', text: 'We record downtime and feed rate before and during the pilot — you see results in numbers, not promises.' },
      { icon: 'users', title: 'Engineering support', text: 'The AEVUM team is with you throughout the pilot: installation, operator training, tuning.' },
      { icon: 'coins', title: 'Priority terms', text: 'Pilot partners are first to get the production version — on terms agreed in the pilot agreement.' },
      { icon: 'layers', title: 'A say in the product', text: 'Your experience and feedback directly shape the final design and software.' },
    ],
  },
  requirements: {
    index: '02',
    label: 'From your side',
    title: 'What we need from you',
    lead: 'Exact requirements are confirmed during the site audit. To get started, this is enough:',
    planLabel: 'Schematic of the work area: the machine, the system zone with a pallet, power supply, the person in charge and performance tracking. Numbers match the list items.',
    planNote: 'Schematic work area · top view',
    items: [
      { title: 'A line with an edgebander', text: 'The machine runs regularly and panels are currently fed by an operator.' },
      { title: 'Space next to the machine', text: 'Free area for the system and the pallet with the stack. We confirm dimensions during the audit.' },
      { title: 'Utilities', text: 'Access to electrical power and, if needed, compressed air.' },
      { title: 'A responsible person', text: 'A process engineer or line supervisor who helps with setup and gives feedback.' },
      { title: 'Basic metrics', text: 'Simple tracking of downtime and output before and during the pilot — to assess the impact honestly.' },
      { title: 'Openness to testing', text: 'Understanding that this is a pre-production system and adjustments are likely in the first weeks.' },
    ],
  },
  process: {
    index: '03',
    label: 'Stages',
    title: 'How the pilot works',
    phases: [
      { title: 'Preparation', steps: 3 },
      { title: 'On-site pilot', steps: 2 },
      { title: 'Decision', steps: 1 },
    ],
    steps: [
      { title: 'Application and first call', text: 'We discuss your plant, machines and materials. We sign an NDA if needed.' },
      { title: 'Site audit', text: 'On-site visit or video walkthrough: measurements, photos, assessment of feeding and downtime.' },
      { title: 'Pilot agreement', text: 'We set goals, success metrics, timelines, responsibilities and financial terms.' },
      { title: 'Preparation and installation', text: 'We adapt the system to your line, install and tune it, and train operators.' },
      { title: 'Trial operation', text: 'The system runs in regular shifts. We collect data and make quick improvements.' },
      { title: 'Results and decision', text: 'Together we review the results and decide on next steps.' },
    ],
  },
  check: {
    index: '04',
    label: 'Self-check',
    title: 'Is your line a good fit?',
    lead: 'Tick what applies to your plant — it takes a minute.',
    items: [
      'At least one edgebander is in operation',
      'Panels are fed to the machine manually by an operator',
      'The machine stands idle when the operator is away',
      'There is room next to the machine for the system and a pallet',
      'The line runs at least one full shift a day',
      'Someone can be responsible for the pilot',
    ],
    score: 'Match',
    results: {
      none: 'Tick the items on the left to see a preliminary assessment here.',
      low: 'A pilot may be premature right now. Still, write to us — let’s see what can be done.',
      mid: 'Your line may be a fit. Let’s clarify the details in a short call.',
      high: 'Your line is a good fit for the pilot. Apply — we will get in touch to arrange an audit.',
    },
    note: 'The assessment is preliminary and is not sent anywhere.',
    cta: 'Apply',
  },
  terms: {
    index: '05',
    label: 'Terms',
    title: 'Terms of participation',
    items: [
      { q: 'How much does the pilot cost?', a: 'Financial terms are set in the pilot agreement and depend on how much the system needs to be adapted to your line. For our first partners we aim to make participation as accessible as possible — details are discussed individually.' },
      { q: 'Will we have to modify the machine or stop production?', a: 'The system is installed next to the machine and places panels on its infeed conveyor. Installation work is scheduled at an agreed time to keep disruption to a minimum.' },
      { q: 'Who is responsible for safety?', a: 'The system has sensors around the work area and handles emergency states. Before start-up we brief your staff, and the rules for the line and each party’s responsibilities are set out in the pilot agreement.' },
      { q: 'What happens to information about our plant?', a: 'We use it only to run the pilot and develop the product. We sign an NDA if needed. Your company name, photos or results are published only with your written consent.' },
      { q: 'What happens after the pilot?', a: 'We review the results together. You can then move to the production version on priority terms or end the cooperation. The procedure and terms for this stage are agreed in advance in the pilot agreement.' },
      { q: 'Can we take part from outside Ukraine?', a: 'The first wave of pilots takes place in Ukraine. Manufacturers from Poland, Czechia and Slovakia can apply now — we will include them in later waves.' },
    ],
  },
  partners: {
    index: '06',
    label: 'Partnership',
    title: 'Other ways to work with us',
    lead: 'Besides pilots, we are looking for partners to help make robotics accessible to furniture manufacturers.',
    items: [
      { icon: 'coins', title: 'Investors', text: 'Companies and funds that believe in industrial robotics. We will tell you about the product, the market and our roadmap.', cta: 'Request the presentation', type: 'investor' },
      { icon: 'link', title: 'Integrators', text: 'Industrial automation companies — for joint implementation and service in Ukraine and the EU.', cta: 'Discuss a partnership', type: 'partner' },
      { icon: 'cpu', title: 'Technology partners', text: 'Makers of components, drives, vacuum systems and software — for joint development and supply.', cta: 'Propose cooperation', type: 'partner' },
      { icon: 'flow', title: 'Machine makers and dealers', text: 'To integrate AEVUM Edge with your equipment and build joint offers for furniture manufacturers.', cta: 'Discuss integration', type: 'partner' },
    ],
  },
  cta: {
    title: 'Be one of the first',
    text: 'Leave a request — we will share the program details and arrange an audit of your line.',
  },
};

export default pilot;
