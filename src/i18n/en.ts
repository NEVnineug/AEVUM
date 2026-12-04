/**
 * SITE COPY — ENGLISH
 * Must keep the same shape as uk.ts (enforced by the Dict type).
 */
import type { Dict } from './index';

const en: Dict = {
  meta: {
    siteName: 'AEVUM',
    defaultDescription:
      'AEVUM is a Ukrainian technology company developing affordable robotic systems for furniture manufacturing. AEVUM Edge automatically feeds panels into edgebanding machines.',
  },

  nav: {
    home: 'Home',
    product: 'AEVUM Edge',
    technology: 'Technology',
    about: 'Company',
    contact: 'Contact',
    menu: 'Menu',
    close: 'Close',
    demo: 'Request a demo',
    skip: 'Skip to main content',
    loading: 'Loading…',
    language: 'Language',
    theme: 'Colour theme',
    themeDark: 'Dark theme',
    themeLight: 'Light theme',
    sections: 'Page sections',
  },

  /** "Next page" teaser at the bottom of pages */
  next: {
    label: 'Next',
    aria: 'Next page',
    pages: {
      '/': 'Back to the start: AEVUM and the system in brief.',
      '/product': 'How the system works, what it is made of and what it gives a plant.',
      '/technology': 'Robotics, automation, control and software.',
      '/about': 'Mission, approach, team and company milestones.',
      '/contact': 'A demo, a commercial proposal or a pilot partnership.',
    },
  },

  common: {
    requestDemo: 'Request a demo',
    learnProduct: 'Explore AEVUM Edge',
    downloadPdf: 'Download product overview (PDF)',
    contactUs: 'Contact us',
    becomePilot: 'Become a pilot partner',
    getProposal: 'Get a proposal',
    more: 'Learn more',
    decrease: 'Decrease',
    increase: 'Increase',
    stageValue: 'Prototype',
    conceptNote: 'Concept visualisation. The final design may differ.',
    targetNote: 'Target figure — to be validated in real production environments.',
    status: {
      done: 'Completed',
      progress: 'In progress',
      next: 'Next stage',
      planned: 'Planned',
      future: 'Future',
    },
    email: 'Email',
    phone: 'Phone',
    telegram: 'Telegram',
    linkedin: 'LinkedIn',
    location: 'Location',
    locationValue: 'Ukraine',
    markets: 'Markets',
    marketsValue: 'Ukraine · Poland · Czechia · Slovakia',
  },

  footer: {
    tagline: 'Affordable robotics for furniture manufacturing.',
    navTitle: 'Navigation',
    contactTitle: 'Contact',
    madeIn: 'Engineered in Ukraine',
    rights: 'All rights reserved.',
    privacy: 'Privacy policy',
  },

  cookie: {
    text: 'We use analytics cookies (Google Analytics) to understand how visitors use this website. You can accept or decline.',
    accept: 'Accept',
    decline: 'Decline',
    more: 'Learn more',
  },

  /* ------------------------------------------------------------------ */
  home: {
    seo: {
      title: 'AEVUM — robotic panel feeding for edgebanding machines',
      description:
        'AEVUM builds affordable robotics for furniture plants. AEVUM Edge automates feeding particleboard and MDF panels into edgebanding machines.',
    },
    hero: {
      eyebrow: 'AEVUM Edge · Robotic panel feeding',
      title: 'Machines shouldn’t wait for people',
      lead: 'AEVUM develops affordable robotic systems for furniture manufacturing. Our first product, AEVUM Edge, automatically feeds particleboard and MDF panels into the edgebanding machine — so your machines can keep running without waiting for an operator.',
      stage: 'Stage: prototype · now accepting pilot partners',
      annotations: {
        gripper: 'Vacuum gripper',
        axis: 'Vertical Z-axis',
        feed: 'Machine infeed',
        stack: 'Panel stack',
      },
    },
    stats: [
      { value: '5–10×', label: 'lower robotics and integration cost than typical industrial solutions — our target' },
      { value: '6–8 months', label: 'target payback period for the manufacturer’s investment' },
      { value: 'MFC · MDF', label: 'melamine-faced chipboard, MDF and other furniture sheet materials' },
    ],
    problem: {
      index: '01',
      label: 'The problem',
      title: 'Expensive equipment sits idle because of manual handling',
      lead: 'In many furniture plants, machine throughput is limited not by the machine itself, but by whether someone is standing next to it. We have studied real production processes — and we see the same constraints again and again.',
      items: [
        {
          title: 'Machine downtime',
          text: 'The edgebanding machine stops whenever there is no one at the infeed: breaks, shift changes, staff being moved between work areas.',
        },
        {
          title: 'Dependence on manual labour',
          text: 'Feeding panels is monotonous physical work. Finding and keeping people for this role is getting harder every year.',
        },
        {
          title: 'Manual intralogistics',
          text: 'Moving and loading panels by hand limits the pace of the entire work area and requires constant staff presence at the machine.',
        },
        {
          title: 'Automation out of reach',
          text: 'Industrial robotic cells are built for large plants: they are expensive, complex to integrate and slow to pay back.',
        },
      ],
    },
    solution: {
      index: '02',
      label: 'The solution',
      title: 'AEVUM Edge — a robot that loads your machine',
      lead: 'A compact robotic system installed at the edgebanding machine’s infeed picks a panel from the stack with a vacuum gripper and feeds it into the machine at a pace that matches its capacity.',
      points: [
        'Automatic feeding of particleboard, MDF and other sheet materials',
        'Vacuum suction gripping designed to protect the decorative surface',
        'Working area adapts to your production layout',
        'Synchronisation with the machine; data exchange with plant software on the roadmap',
      ],
    },
    benefits: {
      index: '03',
      label: 'Benefits',
      title: 'What your production gains',
      compare: { caption: 'Machine run time over a shift', manual: 'Manual feeding', auto: 'With AEVUM Edge', idle: 'idle' },
      items: [
        { icon: 'gauge', title: 'Higher productivity', text: 'Less machine downtime caused by no one being at the infeed.' },
        { icon: 'users', title: 'Optimised staffing', text: 'Fewer people needed to run each work area — and more of them available for skilled tasks.' },
        { icon: 'flow', title: 'Continuous production', text: 'Steady material supply that matches the machine’s capacity, shift after shift.' },
        { icon: 'coins', title: 'Lower operating costs', text: 'Reduced spending on manual labour and internal logistics.' },
        { icon: 'layers', title: 'Scalability', text: 'A foundation for automating adjacent production processes.' },
      ],
    },
    process: {
      index: '04',
      label: 'How it works',
      title: 'Four steps instead of manual feeding',
      lead: 'The system runs the complete feeding cycle on its own — from the stack on the pallet to the machine’s infeed conveyor.',
      steps: [
        { title: 'Stack in place', text: 'A pallet of panels is placed in the system’s working area.' },
        { title: 'Pick', text: 'The vacuum gripper picks the top panel from the stack.' },
        { title: 'Transfer', text: 'The manipulator moves and orients the panel relative to the machine.' },
        { title: 'Feed', text: 'The panel is placed on the infeed conveyor in step with the machine.' },
      ],
    },
    audience: {
      index: '05',
      label: 'Who it’s for',
      title: 'Built for those responsible for production efficiency',
      items: [
        { title: 'Owners and managing directors of furniture plants', text: 'Return on investment, operating costs, competitiveness.', lead: 'You want to know when automation pays off and how it affects unit cost and your position in the market.', focus: ['Return on investment', 'Operating costs', 'Competitiveness'], cta: 'Calculate the cost of manual feeding' },
        { title: 'Production directors', text: 'Equipment utilisation, stable throughput, reduced staffing risk.', lead: 'You need machines running at a steady pace, no matter who is on shift today.', focus: ['Equipment utilisation', 'Stable pace', 'Staff dependency'], cta: 'How automatic feeding works' },
        { title: 'Technical directors and chief engineers', text: 'Integration with existing equipment, reliability, safety.', lead: 'You need to understand how the system fits next to existing equipment, how reliable it is and how safety is ensured.', focus: ['Integration with equipment', 'Reliability', 'Safety'], cta: 'System architecture' },
        { title: 'Industrial automation integrators', text: 'Partnership in deployment and service of the systems.', lead: 'We are looking for partners to deploy and service AEVUM systems at manufacturers in their region.', focus: ['Deployment', 'Service', 'Regional partnership'], cta: 'Discuss a partnership' },
      ],
    },
    stage: {
      index: '06',
      label: 'Development stage',
      title: 'We are building the product together with manufacturers',
      lead: 'AEVUM Edge is at the prototype stage. We are looking for furniture manufacturers ready to become pilot partners: to test the system in a real work area and help shape its final design.',
      cta: 'More about the company',
    },
    cta: {
      title: 'Let’s talk about automating your work area',
      text: 'Send us a request — we’ll get in touch to understand your process and propose a configuration. Pricing is tailored to each project and depends on your plant’s needs.',
    },
  },

  /* ------------------------------------------------------------------ */
  product: {
    seo: {
      title: 'AEVUM Edge — robotic panel feeding system | AEVUM',
      description:
        'AEVUM Edge: a robotic system that feeds particleboard and MDF panels into edgebanding machines. Operating principle, components, specifications, integration.',
    },
    hero: {
      eyebrow: 'Product',
      title: 'AEVUM Edge',
      subtitle: 'Robotic system for automatic feeding of furniture panels into edgebanding machines',
      lead: 'AEVUM Edge automates loading panels into the machine, reducing reliance on manual labour and cutting downtime when no one is at the infeed.',
      pilotCall: 'Now accepting pilot partners',
      stagesNav: 'Development stages',
    },
    overview: {
      index: '01',
      label: 'System overview',
      title: 'One module — the complete feeding cycle',
      paragraphs: [
        'AEVUM Edge is a robotic handling system installed at the infeed of an edgebanding machine. It picks a panel from the stack, transfers it and places it on the infeed conveyor — with no manual handling.',
        'The system is designed as a compact module that adapts to the layout of each specific work area. Our principle is automation without rebuilding the shop floor: the system works alongside your existing equipment.',
        'Going forward, AEVUM Edge will be able to identify parts, track order completion, control the feeding sequence and integrate with other production processes.',
      ],
    },
    explorer: {
      index: '02',
      label: 'Anatomy',
      title: 'Key system modules',
      lead: 'Select a point on the image to learn about each module.',
      hotspots: [
        { id: 'gripper', title: 'Vacuum gripper', text: 'A set of suction cups holds flat workpieces; the gripper is designed not to damage the decorative surface.' },
        { id: 'sensor', title: 'Sensor unit', text: 'A camera and sensors detect the panel position. Planned: reading QR codes and barcodes for part identification.' },
        { id: 'arm', title: 'Manipulator', text: 'Transfers the panel from the stack to the machine and positions it precisely above the conveyor.' },
        { id: 'axis', title: 'Vertical Z-axis', text: 'Raises and lowers the gripper — from the top of the stack to the feeding level.' },
        { id: 'control', title: 'Control unit', text: 'An on-board computer and drive controller manage motion and sensors and handle emergency states.' },
        { id: 'base', title: 'Support base', text: 'A rigid base with adjustable feet for installation next to the machine.' },
        { id: 'feed', title: 'Infeed zone', text: 'The panel is placed on the edgebanding machine’s infeed conveyor.' },
        { id: 'stack', title: 'Material stack', text: 'A pallet of particleboard, MDF or other sheet materials.' },
      ],
    },
    principle: {
      index: '03',
      label: 'Operating principle',
      title: 'How AEVUM Edge feeds panels',
      steps: [
        { title: 'Preparation', text: 'A pallet with a stack of panels is placed in the working area. The operator selects a job on the operator panel.' },
        { title: 'Position detection', text: 'Sensors detect the stack height and the position of the top panel.' },
        { title: 'Pick', text: 'The Z-axis lowers the vacuum gripper; the suction cups secure the panel.' },
        { title: 'Transfer', text: 'The manipulator moves the panel to the machine and orients it for feeding.' },
        { title: 'Feed', text: 'The panel is placed on the infeed conveyor as soon as the machine is ready for the next part.' },
        { title: 'Next cycle', text: 'The system returns to the stack. The cycle repeats while material and jobs remain.' },
      ],
      diagram: {
        stack: 'Panel stack',
        robot: 'AEVUM Edge',
        machine: 'Edgebanding machine',
        conveyor: 'Infeed conveyor',
      },
    },
    architecture: {
      index: '04',
      label: 'Architecture',
      title: 'Core components',
      lead: 'A modular architecture lets the system adapt to different work areas and grow in functionality. The component list reflects the concept currently in development.',
      groups: [
        {
          title: 'Mechanics',
          items: [
            { title: 'Base platform', text: 'Stationary, or mobile and moving between 2–4 workstations.' },
            { title: 'SCARA-type manipulator', text: 'Horizontal movement and rotation of the part.' },
            { title: 'Vertical Z-axis', text: 'Raising and lowering the gripper.' },
            { title: 'Vacuum gripper', text: 'Picking flat workpieces with suction cups.' },
          ],
        },
        {
          title: 'Sensing & safety',
          items: [
            { title: 'Camera / scanner', text: 'Recognising the part and its position, reading QR codes and barcodes.' },
            { title: 'Perimeter sensors', text: 'Safety, obstacle detection, positioning.' },
          ],
        },
        {
          title: 'Control',
          items: [
            { title: 'On-board computer', text: 'Main computing module: cycle logic, planning, communication.' },
            { title: 'Drive controller', text: 'Motor and sensor control, emergency-state handling.' },
            { title: 'Operator panel', text: 'Touchscreen for starting jobs and monitoring operation.' },
          ],
        },
      ],
    },
    specs: {
      index: '05',
      label: 'Specifications',
      title: 'Technical specifications',
      note: 'Exact payload, speed, accuracy and dimension figures will be published once development and prototype testing are complete.',
      pending: 'After testing',
      rows: [
        { k: 'Purpose', v: 'Automated feeding of furniture panels into edgebanding machines' },
        { k: 'System type', v: 'Robotic handling system' },
        { k: 'Materials', v: 'Particleboard, MDF and other furniture sheet materials' },
        { k: 'Gripping method', v: 'Vacuum system with suction cups' },
        { k: 'Working area', v: 'Adapts to the configuration of the production area' },
        { k: 'Integration', v: 'Synchronisation with the edgebanding machine; data exchange with plant software (ERP/MES) on the roadmap' },
        { k: 'Part identification', v: 'Future feature', future: true },
        { k: 'Order tracking', v: 'Future feature', future: true },
        { k: 'Payload', v: '', pending: true },
        { k: 'Cycle time', v: '', pending: true },
        { k: 'Positioning accuracy', v: '', pending: true },
        { k: 'Dimensions and weight', v: '', pending: true },
        { k: 'Price', v: 'On request — depends on configuration and integration requirements' },
      ],
    },
    integration: {
      index: '06',
      label: 'Integration',
      title: 'Works with your production, not instead of it',
      items: [
        { icon: 'link', title: 'Production equipment', text: 'Synchronised with the edgebanding machine: feeds a panel when the machine is ready to accept it.' },
        { icon: 'cpu', title: 'Software', text: 'Data exchange with plant systems, including ERP/MES, is on the development roadmap.' },
        { icon: 'scan', title: 'Part identification', text: 'Reading QR codes and barcodes to track parts and orders — a future feature.' },
        { icon: 'layers', title: 'Adjacent processes', text: 'The architecture lays the groundwork for automating neighbouring operations and areas.' },
      ],
    },
    calculator: {
      index: '07',
      label: 'Estimate',
      title: 'What does manual feeding cost your plant?',
      lead: 'Enter the parameters of your work area to estimate the current cost of feeding panels by hand and the time your machines lose when no one is at the infeed.',
      fields: {
        machines: 'Number of edgebanding machines',
        shifts: 'Shifts per day',
        workers: 'Feeding operators (per machine per shift)',
        cost: 'Fully loaded monthly cost per operator',
        costHint: 'salary + taxes and contributions',
        downtime: 'Downtime with no one at the infeed, min per 8-hour shift',
        days: 'Working days per year',
        currency: 'Currency',
      },
      results: {
        labour: 'Annual cost of manual feeding',
        hours: 'Machine downtime hours per year',
        share: 'Share of working time lost to downtime',
        perMachine: 'per machine',
      },
      disclaimer: 'This estimate is indicative and is not a commercial offer. We will prepare a detailed impact and payback assessment tailored to your plant.',
      cta: 'Get a tailored estimate',
      defaults: { cost: 1800, currency: 'EUR' },
    },
    future: {
      index: '08',
      label: 'Roadmap',
      title: 'What comes next',
      items: [
        { title: 'Part identification', text: 'Recognising every part by QR code or barcode.' },
        { title: 'Order tracking', text: 'Transparency of order completion down to the individual part.' },
        { title: 'Sequence control', text: 'Feeding parts in the right order according to the job.' },
        { title: 'Product family', text: 'Solutions for different processes, machine types and plant sizes.' },
      ],
    },
    faq: {
      index: '09',
      label: 'FAQ',
      title: 'Frequently asked questions',
      items: [
        { q: 'What stage is the product at?', a: 'AEVUM Edge is in development and prototyping. The initial prototype of the robotic mechanism is already built; we are now developing the complete system for testing directly in a furniture plant.' },
        { q: 'Can we become a pilot partner?', a: 'Yes. We are looking for furniture manufacturers to test and deploy the system. Pilot partners get early access to the technology and can shape the configuration around their processes.' },
        { q: 'How much does the system cost?', a: 'We don’t publish prices: the cost depends on configuration, your plant’s needs and integration requirements. Send us a request and we’ll prepare an individual proposal.' },
        { q: 'Which materials does AEVUM Edge handle?', a: 'Particleboard, MDF and other furniture sheet materials. Gripping is done with vacuum suction cups.' },
        { q: 'Will the system fit our machine?', a: 'The working area adapts to the layout of the production area, and the system is being designed to interact with existing equipment. Tell us about your work area and we’ll assess compatibility.' },
        { q: 'When will exact specifications be available?', a: 'Once development and prototype testing are complete. We only publish verified figures.' },
      ],
    },
    cta: {
      title: 'Want to see the AEVUM Edge prototype?',
      text: 'Request a demo or download the product overview. We’ll walk you through the system’s capabilities and discuss your work area.',
    },
  },

  /* ------------------------------------------------------------------ */
  technology: {
    seo: {
      title: 'Technology — robotics for furniture production | AEVUM',
      description:
        'AEVUM technology areas: robotic systems, production process automation, intelligent control and software for furniture manufacturing.',
    },
    hero: {
      eyebrow: 'Technology',
      title: 'Engineering for the real shop floor',
      lead: 'We combine mechanics, sensing and software to make robotics affordable not only for large plants.',
    },
    areas: {
      index: '01',
      label: 'Focus areas',
      title: 'Technology areas',
      items: [
        {
          icon: 'robot',
          title: 'Robotic systems',
          text: 'Compact handling systems for sheet materials.',
          points: ['Modular mechanical design', 'Vacuum gripping of flat workpieces', 'Adaptation to the work area layout', 'Stationary or mobile configuration'],
        },
        {
          icon: 'flow',
          title: 'Process automation',
          text: 'Automating intralogistics around production equipment.',
          points: ['Feeding material into machines', 'Transfer between work areas', 'Feeding sequence control', 'Linking adjacent operations'],
        },
        {
          icon: 'cpu',
          title: 'Intelligent control & software',
          text: 'Software that runs the system and makes the process transparent.',
          points: ['Cycle and safety control', 'Operator interface', 'Machine vision and part identification', 'Data exchange with plant systems'],
        },
        {
          icon: 'compass',
          title: 'Future directions',
          text: 'Growing the platform from a single operation to a connected production flow.',
          points: ['Part-level order tracking', 'Sorting and buffering', 'ERP/MES integration', 'Product variants for other processes'],
        },
      ],
    },
    principles: {
      index: '02',
      label: 'Principles',
      title: 'AEVUM engineering principles',
      items: [
        { title: 'Affordability', text: 'Our goal is to cut the cost of robots and their integration by 5–10× compared with typical industrial solutions.' },
        { title: 'Fast payback', text: 'We design for an investment payback of roughly 6–8 months. This is a target that we will validate in real production environments.' },
        { title: 'Compatibility', text: 'The system works alongside existing equipment and doesn’t require rebuilding the shop floor.' },
        { title: 'Modularity', text: 'From a single work area to adjacent processes — without replacing the base platform.' },
        { title: 'Safety', text: 'Perimeter sensors, obstacle detection and emergency-state handling are built into the architecture from day one.' },
        { title: 'Verified data', text: 'We publish specifications only after testing. No promises we can’t back up.' },
      ],
    },
    stack: {
      index: '03',
      label: 'Architecture',
      title: 'Three system layers',
      layers: [
        { title: 'Software layer', text: 'Job logic, cycle planning, operator interface, data exchange.' },
        { title: 'Control layer', text: 'On-board computer, drive controller, sensor signal and emergency-state processing.' },
        { title: 'Physical layer', text: 'Platform, manipulator, Z-axis, vacuum gripper, camera and sensors.' },
      ],
    },
    cta: {
      title: 'Looking for a technology partner?',
      text: 'We are open to collaboration with manufacturers, integrators and technology companies.',
    },
  },

  /* ------------------------------------------------------------------ */
  about: {
    seo: {
      title: 'Company — mission, team, vision | AEVUM',
      description:
        'AEVUM is a Ukrainian technology company developing robotic systems for furniture manufacturing automation. Mission, development approach, team and roadmap.',
    },
    hero: {
      eyebrow: 'Company',
      title: 'Making robotics affordable for furniture manufacturing',
      lead: 'AEVUM is a Ukrainian technology company developing robotic systems and solutions for automating furniture production.',
    },
    mission: {
      index: '01',
      label: 'Mission & vision',
      missionTitle: 'Mission',
      missionText: 'To raise the utilisation of production equipment by freeing people from monotonous manual handling — and to make this affordable not only for large plants.',
      visionTitle: 'Vision',
      visionText: 'Furniture production where machines run continuously, robots take on repetitive physical work, and people manage processes and quality.',
    },
    approach: {
      index: '02',
      label: 'Approach',
      title: 'How we develop',
      items: [
        { title: 'We start on the shop floor', text: 'We study furniture plants, talk to their people and analyse real processes and pain points before we design anything.' },
        { title: 'We iterate with prototypes', text: 'We test ideas in hardware as early as possible: from CAD designs to a working mechanism.' },
        { title: 'We test with partners', text: 'The final system will be validated directly in furniture production together with our pilot partners.' },
        { title: 'We speak in numbers', text: 'We set measurable goals — cost, payback, productivity — and publish only verified results.' },
      ],
    },
    team: {
      index: '03',
      label: 'Team',
      title: 'The people behind AEVUM',
      lead: 'Engineers and entrepreneurs combining robotics, software and an understanding of furniture production.',
      joinTitle: 'Join the team',
      joinText: 'We are looking for engineers who want to build robots for real production.',
      joinCta: 'Write to us',
    },
    roadmapSection: {
      index: '04',
      label: 'Journey',
      title: 'Development milestones',
      lead: 'We are open about where the product stands today.',
    },
    future: {
      index: '05',
      label: 'Industry outlook',
      title: 'The future of the furniture industry',
      items: [
        { title: 'Robotics will become standard for mid-sized plants', text: 'Affordable modular systems will make automation realistic not only for large factories, but also for small and mid-sized manufacturers.' },
        { title: 'Every part will have a digital trace', text: 'Part identification and tracking will make production transparent — from cutting to packaging.' },
        { title: 'People will move to process management', text: 'Robots will handle repetitive operations, while staff focus on set-up, quality control and improving production.' },
      ],
    },
    partners: {
      index: '06',
      label: 'Collaboration',
      title: 'Open to partnership',
      items: [
        { title: 'Pilot partners', text: 'Furniture manufacturers ready to test AEVUM Edge in their work area and gain early access to the technology.', cta: 'Become a pilot partner', type: 'pilot' },
        { title: 'Investors', text: 'Companies and funds that believe in industrial robotics. We’ll share the product, the market and our growth plan.', cta: 'Request the investor deck', type: 'investor' },
        { title: 'Integrators', text: 'Industrial automation companies — for joint deployment and service across Ukraine and the EU.', cta: 'Discuss a partnership', type: 'partner' },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  roadmap: [
    { status: 'done', title: 'Field research in plants', text: 'Analysis of processes in furniture plants and interviews with their teams.' },
    { status: 'done', title: 'Concept & CAD', text: 'First 3D models, CAD designs and drawings of the robotic system.' },
    { status: 'done', title: 'Initial prototype', text: 'The first prototype of the robotic mechanism has been built.' },
    { status: 'progress', title: 'Complete system', text: 'Developing the system for in-plant testing and its full 3D visualisation.' },
    { status: 'next', title: 'Pilot testing', text: 'Testing directly in a furniture plant together with partners.' },
    { status: 'planned', title: 'Commercial version', text: 'Publication of verified specifications, first commercial deployments.' },
    { status: 'future', title: 'Product family', text: 'Part identification, order tracking and variants for other processes.' },
  ],

  /* ------------------------------------------------------------------ */
  contact: {
    seo: {
      title: 'Contact — request a demo or a proposal | AEVUM',
      description:
        'Get in touch with AEVUM: request an AEVUM Edge demo, a commercial proposal, a pilot partnership or investor information.',
    },
    hero: {
      eyebrow: 'Contact',
      title: 'Tell us about your production',
      lead: 'Send us a request — we’ll get in touch to clarify the details and suggest the next step: a demo, a consultation or an individual proposal.',
    },
    direct: 'Contact details',
    next: {
      title: 'What happens next',
      steps: [
        'We get in touch and clarify your requirements.',
        'We discuss your work area, equipment and materials.',
        'We propose a format: a demo, a pilot or an individual proposal.',
      ],
    },
  },

  form: {
    title: 'Request',
    type: 'Subject',
    types: {
      demo: 'Demo',
      quote: 'Commercial proposal',
      pilot: 'Pilot partnership',
      investor: 'Investment',
      partner: 'Partnership / integration',
      other: 'Other',
    },
    name: 'Full name',
    company: 'Company',
    position: 'Job title',
    country: 'Country',
    email: 'Email',
    phone: 'Phone',
    machines: 'Number of edgebanding machines',
    machinesOptions: ['—', '1', '2–3', '4–10', '10+'],
    message: 'Message',
    messagePlaceholder: 'Briefly describe your work area, materials and requirements',
    consent: 'I agree to the processing of my personal data in accordance with the',
    consentLink: 'privacy policy',
    submit: 'Send request',
    sending: 'Sending…',
    required: 'Required field',
    invalidEmail: 'Please check the email address',
    successTitle: 'Thank you! Your request has been received.',
    successText: 'We will get back to you shortly.',
    errorText: 'We couldn’t send your request. Please try again or email us at',
    another: 'Send another request',
    mailtoTitle: 'Your request email is ready.',
    mailtoText: 'We opened your email app with a pre-filled message — just press “Send”. If it did not open, write to us at',
    mailtoSubject: 'Website request',
    phoneCountry: 'Country code',
    phoneCommon: 'Common',
    phoneAll: 'All countries',
    phoneNone: 'Country',
    countryPlaceholder: 'Start typing, e.g. Germany',
    countryNoResults: 'Nothing found — check the spelling',
    countryCommon: 'Common',
    consentShort: 'Consent to data processing',
    optional: 'optional',
    counter: '{n} of {max}',
    draftRestored: 'We restored your unfinished request.',
    draftClear: 'Clear form',
    summary: 'Please check these fields:',
    /** Validation texts: {placeholders} are substituted */
    v: {
      fix: 'Fix',
      apply: 'Change to {value}',
      required: 'Required field',
      name: {
        required: 'Tell us how to address you',
        digits: 'A name cannot contain digits',
        chars: 'Characters not allowed: {chars}',
        noLetters: 'Please enter your name in letters',
        tooShort: 'Too short — at least 2 letters',
        tooLong: 'Too long — up to {max} characters',
        mixed: 'The word “{word}” mixes Latin and Cyrillic letters — check your keyboard layout',
        repeat: 'This looks like random letters — please check',
        oneWord: 'Add your surname — it helps us address you properly',
      },
      company: {
        required: 'Enter your company name (or “Private individual”)',
        chars: 'Characters not allowed: {chars}',
        noAlnum: 'The name must contain letters or digits',
        tooShort: 'Too short — at least 2 characters',
        tooLong: 'Too long — up to {max} characters',
        mixed: 'The word “{word}” mixes Latin and Cyrillic letters — check your keyboard layout',
      },
      position: {
        chars: 'Characters not allowed: {chars}',
        noLetters: 'Please describe your role in words',
        tooLong: 'Too long — up to {max} characters',
      },
      country: {
        unknown: 'We don’t recognise this country — pick one from the list',
        guess: 'Did you mean {value}?',
      },
      email: {
        required: 'Enter your email — we’ll reply to it',
        noAt: 'The “@” is missing — the address should look like name@company.com',
        manyAt: 'There should be only one “@”',
        noLocal: 'The name before “@” is missing',
        noDomain: 'The domain after “@” is missing — e.g. gmail.com',
        noTld: 'The domain ending is missing — e.g. “.com” or “.de”',
        comma: 'There is a comma instead of a dot in the domain',
        spaces: 'An email address cannot contain spaces',
        localDots: 'A dot cannot be at the start, at the end or doubled',
        domainDots: 'Extra dot in the domain',
        localChars: 'Characters not allowed before “@”: {chars}',
        domainChars: 'Characters not allowed in the domain: {chars}',
        hyphen: 'A domain part cannot start or end with a hyphen',
        badTld: 'The ending “.{tld}” looks wrong',
        tooLong: 'The address is too long',
        invalid: 'Please check the email address',
        cyrillic: 'Email addresses use Latin letters — check your keyboard layout',
        layout: 'Looks like it was typed in a Cyrillic layout. Did you mean {value}?',
        typo: 'Did you mean {value}?',
      },
      phone: {
        chars: 'Only digits, spaces, brackets and hyphens are allowed. Remove: {chars}',
        plus: '“+” can only be at the start of the number',
        noCountry: 'Choose a country code or enter the full number starting with “+”',
        invalidCountry: 'There is no country with code {code} — check the start of the number',
        tooShortBare: 'The number is too short',
        tooLongBare: 'The number is too long',
        tooShort: 'Too short: {dial} ({country}) numbers have {n} digits after the code, you entered {got}',
        tooShortApprox: 'Too short: {dial} ({country}) numbers usually have {n} digits after the code, you entered {got}',
        tooLong: 'Too long: {dial} ({country}) numbers have {n} digits after the code, you entered {got}',
        tooLongApprox: 'Too long for {dial} ({country}): {got} digits after the code',
        invalid: 'This number doesn’t exist ({country}) — check the operator or area code',
        oldPrefix: 'The trunk “8” is no longer used. Save it as {value}?',
        switched: 'Country code detected from the number: {country}',
      },
      message: {
        required: 'For “Other”, please briefly describe your request',
        tooShort: 'Please add a little more detail — at least {min} characters',
        tooLong: 'Too long: {n} characters of {max} allowed',
      },
      consent: 'We can’t process the request without your consent',
    },
  },

  /* ------------------------------------------------------------------ */
  privacy: {
    seo: {
      title: 'Privacy policy | AEVUM',
      description: 'How AEVUM collects, uses and protects the personal data of website visitors.',
    },
    title: 'Privacy policy',
    updated: 'Updated: December 2026',
    sections: [
      { h: 'Who we are', p: ['This website is operated by AEVUM ([legal entity name, registration number, address]; “we”). We are the controller of the personal data you provide through this website. For any questions about data processing, contact us at {email}.'] },
      { h: 'What data we collect', p: ['Data you voluntarily provide in the request form: name, company, job title, country, email, phone, number of machines and message text. The site language and the address of the page the request was sent from may also be submitted automatically.', 'When you visit the website, the hosting provider may automatically record technical data (IP address, browser type, time of request) in server logs to keep the site running and secure.', 'If you consent to analytics cookies — website usage data (pages viewed, referral sources, device type, approximate location) via Google Analytics. This data is linked to a pseudonymous cookie identifier and is not used to identify you.'] },
      { h: 'Purpose and legal basis', p: ['We process data to respond to your request, prepare a proposal or arrange a demo (legal basis: steps taken at your request prior to entering into a contract, and your consent).', 'Analytics data is used to improve the website, only with your consent.'] },
      { h: 'Data sharing', p: ['We do not sell personal data. Depending on the website configuration, your request is either submitted via a form-processing service (with a notification sent to a messenger) or prepared as an email in your own mail app and delivered to our corporate mailbox through your email provider.', 'Data may be processed by our technical providers (hosting, form processing, corporate email, a messenger used for request notifications, Google Analytics) solely for the purposes described above. Some providers (including Google) may process data outside Ukraine and the EU.'] },
      { h: 'Retention', p: ['Request data is kept for as long as needed to communicate with you, but no longer than 3 years after the last contact, unless the law requires otherwise.'] },
      { h: 'Your rights', p: ['You have the right to access, rectify or erase your data, restrict or object to processing, withdraw consent and lodge a complaint with a supervisory authority. To exercise these rights, write to {email}.'] },
      { h: 'Cookies', p: ['The website stores two technical entries in your browser’s localStorage: aevum-consent (your analytics cookie choice) and aevum-theme (your light/dark theme choice). They contain no personal data and are not sent to any server.', 'Google Analytics cookies (_ga, _ga_*) are set only after your consent and are kept for up to 2 years. You can change your decision by clearing the site data in your browser; the consent banner will then appear again.'] },
    ],
  },

  notFound: {
    seo: { title: 'Page not found | AEVUM', description: 'Page not found.' },
    title: 'Page not found',
    text: 'The page may have been moved, or the address may contain a typo.',
    back: 'Back to home',
  },

  brochure: {
    title: 'AEVUM Edge — product overview',
    subtitle: 'Robotic system for automatic feeding of furniture panels into edgebanding machines',
    contacts: 'Contact',
  },
};

export default en;
