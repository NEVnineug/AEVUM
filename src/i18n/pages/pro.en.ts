/** AEVUM Edge Pro and AEVUM Cut Pro pages — English. Must mirror pro.uk.ts. Prices are not published. */
import type proUk from './pro.uk';

const pro: typeof proUk = {
  stageLabel: 'Status',
  products: {
    'edge-pro': {
      seo: {
        title: 'AEVUM Edge Pro — robotic part feeding for edgebanders',
        description: 'AEVUM Edge Pro integrates an industrial 6-axis KUKA or FANUC robot to feed furniture parts into the edgebanding machine automatically. Turnkey, with a 24-month warranty.',
      },
      hero: {
        eyebrow: 'Product · edgebanding',
        title: 'AEVUM Edge Pro',
        subtitle: 'Robotic feeding of furniture parts into the edgebanding machine, built on an industrial robot',
        lead: 'We integrate a proven KUKA or FANUC industrial manipulator with a vacuum gripper at your work area — turnkey, synchronised with the machine and backed by a results guarantee.',
      },
      facts: [
        { k: 'Robot', v: '6-axis KUKA / FANUC' },
        { k: 'Payload', v: 'from 70 kg' },
        { k: 'Integration time', v: '~2 months' },
      ],
      overview: {
        index: '01',
        label: 'Overview',
        title: 'An industrial robot at the edgebander’s infeed',
        paragraphs: [
          'AEVUM Edge Pro picks a part from the stack with a vacuum gripper, moves and orients it and places it on the edgebanding machine’s infeed conveyor — at a pace that matches the machine’s capacity.',
          'At its core is a series-production 6-axis KUKA or FANUC industrial robot. We select a used manipulator, check its technical condition and fit it with a vacuum gripper for your parts.',
          'For plants that need automation now: robot, gripper, programming, safety and staff training — all in one project.',
        ],
      },
      steps: {
        index: '02',
        label: 'How it works',
        title: 'The feeding cycle',
        items: [
          { title: 'Stack in the work area', text: 'A pallet of parts is placed within the robot’s reach.' },
          { title: 'Pick-up', text: 'A vacuum gripper chosen for your parts picks up the top workpiece.' },
          { title: 'Transfer', text: 'The robot moves the part and orients it relative to the machine.' },
          { title: 'Feeding', text: 'The part is placed on the infeed conveyor when the machine is ready for it.' },
        ],
      },
      specs: {
        index: '04',
        label: 'Specifications',
        title: 'Technical specifications',
        rows: [
          { k: 'Purpose', v: 'Robotic feeding of furniture parts into the edgebanding machine' },
          { k: 'Robot type', v: '6-axis KUKA or FANUC industrial robot' },
          { k: 'Rated payload', v: 'from 70 kg (including the gripper)' },
          { k: 'Reach', v: 'from 2,400 mm' },
          { k: 'Gripping method', v: 'Vacuum gripper chosen for your parts' },
          { k: 'Materials', v: 'Particleboard, MDF and other furniture sheet materials' },
          { k: 'Integration', v: 'Synchronisation with the machine, safety system set-up' },
          { k: 'Robot condition', v: 'Used, after a technical inspection' },
          { k: 'Integration time', v: 'About 2 months' },
          { k: 'Warranty', v: '24 months from acceptance, extendable to 36 months by agreement' },
        ],
        note: 'The exact robot model, its condition and the final configuration are agreed before the contract is signed.',
      },
      faq: {
        index: '06',
        label: 'Questions',
        title: 'Frequently asked questions',
        items: [
          { q: 'How is Edge Pro different from AEVUM Edge?', a: 'AEVUM Edge is our own compact column-type system, currently in development and pilots. Edge Pro is built on a series-production KUKA or FANUC industrial robot: it can be deployed now and handles heavier parts and a larger reach.' },
          { q: 'Why a used robot?', a: 'A used industrial robot after a technical inspection is proven series-production equipment at a much lower price. We agree the model, condition and configuration before the contract, and the integrated system comes with a 24-month warranty.' },
          { q: 'Will it work with our machine?', a: 'During the audit we analyse the machine, parts, cycle and work area and record everything in the technical specification. The robot is synchronised with the machine and feeds a part when it is ready.' },
          { q: 'What if the system doesn’t meet the agreed requirements?', a: 'If the integrated system does not meet the agreed acceptance criteria and we cannot fix it, we refund the amount paid for the system, including the prepayment, once the equipment is returned. The procedure and timing are set out in the contract.' },
          { q: 'How much does Edge Pro cost?', a: 'The price depends on the robot model, the gripper and the integration. Send us a request — after a site audit we will prepare a commercial proposal with a payment schedule.' },
        ],
      },
      cta: {
        title: 'Let’s discuss Edge Pro for your machine',
        text: 'Tell us about your machine and parts — we will prepare a technical specification and a commercial proposal.',
      },
    },
    'cut-pro': {
      seo: {
        title: 'AEVUM Cut Pro — robotic panel feeding for panel saws',
        description: 'AEVUM Cut Pro integrates an industrial 6-axis KUKA or FANUC robot to feed panels to the panel saw. Turnkey, with a 24-month warranty.',
      },
      hero: {
        eyebrow: 'Product · panel cutting',
        title: 'AEVUM Cut Pro',
        subtitle: 'Robotic panel feeding for the panel saw, built on an industrial robot',
        lead: 'A KUKA or FANUC industrial robot with a vacuum gripper picks up a panel and places it on the panel saw table — in line with your production process.',
      },
      facts: [
        { k: 'Robot', v: '6-axis KUKA / FANUC' },
        { k: 'Payload', v: 'from 70 kg' },
        { k: 'Integration time', v: '~2 months' },
      ],
      overview: {
        index: '01',
        label: 'Overview',
        title: 'A robot at the panel saw',
        paragraphs: [
          'AEVUM Cut Pro automates the heaviest manual job in the cutting area — feeding panels to the machine. The robot picks up a panel with a vacuum gripper and moves it in line with the production process.',
          'At its core is a series-production 6-axis KUKA or FANUC industrial robot. For cutting, we separately check the weight of full-size panels together with the gripper to choose a robot with enough payload margin.',
          'Turnkey integration: audit, robot selection and preparation, installation and programming, commissioning on your panels and staff training.',
        ],
      },
      steps: {
        index: '02',
        label: 'How it works',
        title: 'The feeding cycle',
        items: [
          { title: 'Panel stack', text: 'A pallet of full-size panels is placed in the robot’s work area.' },
          { title: 'Pick-up', text: 'The vacuum gripper picks up the top panel from the stack.' },
          { title: 'Transfer', text: 'The robot moves the panel and orients it relative to the saw table.' },
          { title: 'Placement', text: 'The panel is placed on the panel saw table for the next operation.' },
        ],
      },
      specs: {
        index: '04',
        label: 'Specifications',
        title: 'Technical specifications',
        rows: [
          { k: 'Purpose', v: 'Robotic panel feeding for the panel saw' },
          { k: 'Robot type', v: '6-axis KUKA or FANUC industrial robot' },
          { k: 'Rated payload', v: 'from 70 kg (including the gripper)' },
          { k: 'Reach', v: 'from 2,400 mm' },
          { k: 'Gripping method', v: 'Vacuum gripper chosen for your panels' },
          { k: 'Materials', v: 'Particleboard, MDF and other sheet materials, including full-size panels' },
          { k: 'Integration', v: 'Synchronisation with the machine, safety system set-up' },
          { k: 'Robot condition', v: 'Used, after a technical inspection' },
          { k: 'Integration time', v: 'About 2 months' },
          { k: 'Warranty', v: '24 months from acceptance, extendable to 36 months by agreement' },
        ],
        note: 'The weight of full-size panels together with the gripper is checked separately. The exact robot model and configuration are agreed before the contract is signed.',
      },
      faq: {
        index: '06',
        label: 'Questions',
        title: 'Frequently asked questions',
        items: [
          { q: 'Which panels does Cut Pro handle?', a: 'Particleboard, MDF and other sheet materials, including full-size panels. We choose the robot and vacuum gripper for the weight and size of your panels.' },
          { q: 'Will it work with our panel saw?', a: 'During the audit we analyse the machine, panels, cycle and work area and record the machine interface and safety requirements in the technical specification.' },
          { q: 'Why a used robot?', a: 'A used industrial robot after a technical inspection is proven series-production equipment at a much lower price. The integrated system comes with a 24-month warranty.' },
          { q: 'What if the system doesn’t meet the agreed requirements?', a: 'If the system does not meet the agreed acceptance criteria and we cannot fix it, we refund the amount paid for it, including the prepayment, once the equipment is returned. The procedure and timing are set out in the contract.' },
          { q: 'How much does Cut Pro cost?', a: 'The price depends on the robot model, the gripper and the integration. After a site audit we will prepare a commercial proposal with a payment schedule.' },
        ],
      },
      cta: {
        title: 'Let’s automate feeding at your cutting area',
        text: 'Tell us about your machine and panels — we will prepare a technical specification and a commercial proposal.',
      },
    },
  },
  turnkey: {
    index: '03',
    label: 'Turnkey integration',
    title: 'From audit to start-up — one team',
    lead: 'End-to-end deployment of KUKA and FANUC industrial robots in a running furniture plant.',
    facts: [
      { v: '~2 months', k: 'Planned integration time' },
      { v: '24 months', k: 'Warranty on the integrated system' },
      { v: 'up to 36 months', k: 'Extended warranty by agreement' },
    ],
    services: [
      { icon: 'target', title: 'Audit and specification', text: 'Analysis of the machine, parts, cycle and work area. Agreeing the acceptance criteria.' },
      { icon: 'robot', title: 'Robot selection and preparation', text: 'Selecting a used manipulator, checking its condition and fitting a vacuum gripper.' },
      { icon: 'cpu', title: 'Installation and programming', text: 'Installation, path tuning, synchronisation with the machine and safety system set-up.' },
      { icon: 'gauge', title: 'Commissioning', text: 'Testing on your parts, checking the agreed specification, staff briefing.' },
      { icon: 'users', title: 'Technical support', text: 'Remote diagnostics, advice and scheduled maintenance under an agreed plan.' },
      { icon: 'shield', title: 'Repair and restoration', text: 'Fault diagnosis, repair and replacement of components under warranty or service terms.' },
    ],
  },
  guarantee: {
    index: '05',
    label: 'Guarantees',
    title: 'We stand behind the result',
    warranty: {
      title: 'System warranty',
      text: '24 months from the date the customer accepts the system. The warranty can be extended to 36 months by separate agreement. Warranty cases, maintenance schedule, consumables and repair terms are set out in the contract.',
    },
    refund: {
      title: 'If we don’t meet the agreed specification, we refund you',
      text: 'If the integrated system does not meet the agreed acceptance criteria and we cannot fix it, we refund the amount paid for the system, including the prepayment, once the equipment is returned. The refund procedure and timing are set out in the contract.',
    },
    tz: {
      title: 'We agree the result before work starts',
      lead: 'The technical specification records:',
      items: ['Workpiece sizes and weights', 'Robot operations', 'Throughput or cycle time', 'Feeding accuracy', 'Operating conditions', 'Machine interface', 'Safety requirements', 'Acceptance criteria'],
    },
    note: 'System configuration, start date, payment schedule and service terms are agreed by the parties in the contract. These terms apply to AEVUM Edge Pro and Cut Pro; for AEVUM Edge they are agreed separately.',
  },
};

export default pro;
