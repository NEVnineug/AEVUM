/** AEVUM product range — English. Must mirror lineup.uk.ts. Prices are not published on the site. */
import type lineupUk from './lineup.uk';

const lineup: typeof lineupUk = {
  switcher: 'AEVUM products',
  choose: 'Choose a product',
  status: {
    dev: 'In development · pilots',
    ready: 'Available for deployment',
  },
  items: [
    {
      id: 'edge',
      path: '/product',
      name: 'AEVUM Edge',
      kind: 'Own design · edgebanding',
      text: 'A column-type robotic system designed by AEVUM that automatically feeds furniture parts into the edgebanding machine.',
      status: 'dev',
      facts: ['AEVUM’s own design', 'Compact module next to the machine', 'Stage: prototype, recruiting pilot partners'],
      alt: 'AEVUM Edge — a column-type robotic system next to an edgebanding machine',
    },
    {
      id: 'edge-pro',
      path: '/product?product=edge-pro',
      name: 'AEVUM Edge Pro',
      kind: 'Industrial robot · edgebanding',
      text: 'Robotic feeding of furniture parts into the edgebanding machine, built on an industrial 6-axis robot with a vacuum gripper.',
      status: 'ready',
      facts: ['KUKA or FANUC robot', 'Payload from 70 kg', 'Turnkey integration in ~2 months'],
      alt: 'AEVUM Edge Pro — an industrial robot feeding a part into an edgebanding machine',
    },
    {
      id: 'cut-pro',
      path: '/product?product=cut-pro',
      name: 'AEVUM Cut Pro',
      kind: 'Industrial robot · panel cutting',
      text: 'Robotic panel feeding for the panel saw: picking up and moving sheet materials in line with your production process.',
      status: 'ready',
      facts: ['KUKA or FANUC robot', 'Full-size panels with a vacuum gripper', 'Turnkey integration in ~2 months'],
      alt: 'AEVUM Cut Pro — an industrial robot placing a panel on a panel saw table',
    },
  ],
  home: {
    index: '03',
    label: 'Products',
    title: 'Three solutions — for your machine and your task',
    lead: 'From our own compact AEVUM Edge system to turnkey integration of proven KUKA and FANUC industrial robots — for edgebanding and panel cutting.',
    more: 'Learn more',
  },
};

export default lineup;
