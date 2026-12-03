/**
 * КОМАНДА
 * ---------------------------------------------------------------
 * Щоб додати людину — скопіюйте блок і заповніть поля.
 * Фото: покладіть файл у src/assets/team/ (наприклад, ivanka.jpg,
 * бажано квадратне від 800×800 px) та підключіть його через import:
 *
 *   import ivanka from '../assets/team/ivanka.jpg';
 *   ...
 *   photo: ivanka,
 *
 * Поки photo не задано — показується монограма з ініціалів.
 * Поле placeholder: true позначає картку-заготовку (на сайті вона
 * виглядає як звичайна картка) — приберіть його, коли заповните дані.
 */
import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n';

export interface TeamMember {
  name: Record<Locale, string>;
  role: Record<Locale, string>;
  bio: Record<Locale, string>;
  photo?: ImageMetadata;
  linkedin?: string;
  email?: string;
  placeholder?: boolean;
}

export const team: TeamMember[] = [
  {
    placeholder: true,
    name: { uk: 'Ім’я Прізвище', en: 'Name Surname' },
    role: { uk: 'Співзасновник, CEO', en: 'Co-founder, CEO' },
    bio: {
      uk: 'Стратегія, розвиток бізнесу та партнерства з виробниками.',
      en: 'Strategy, business development and partnerships with manufacturers.',
    },
    linkedin: '',
  },
  {
    placeholder: true,
    name: { uk: 'Іванка Прізвище', en: 'Ivanka Surname' },
    role: { uk: 'Співзасновниця', en: 'Co-founder' },
    bio: {
      uk: 'Розвиток продукту, комунікація з виробниками та партнерами.',
      en: 'Product development, communication with manufacturers and partners.',
    },
    linkedin: '',
  },
  {
    placeholder: true,
    name: { uk: 'Ім’я Прізвище', en: 'Name Surname' },
    role: { uk: 'Провідний інженер з робототехніки', en: 'Lead Robotics Engineer' },
    bio: {
      uk: 'Механіка, кінематика та конструкція роботизованої системи.',
      en: 'Mechanics, kinematics and design of the robotic system.',
    },
    linkedin: '',
  },
  {
    placeholder: true,
    name: { uk: 'Ім’я Прізвище', en: 'Name Surname' },
    role: { uk: 'Інженер із систем керування та ПЗ', en: 'Control Systems & Software Engineer' },
    bio: {
      uk: 'Електроніка, системи керування, машинний зір і програмне забезпечення.',
      en: 'Electronics, control systems, machine vision and software.',
    },
    linkedin: '',
  },
];
