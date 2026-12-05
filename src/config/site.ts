/**
 * ГОЛОВНІ НАЛАШТУВАННЯ САЙТУ
 * ---------------------------------------------------------------
 * Тут змінюються контакти, аналітика та обробка заявок.
 * Усі тексти сторінок — у src/i18n/uk.ts та src/i18n/en.ts.
 * Команда — у src/data/team.ts.
 */
import { withBase } from '../i18n';
export { SITE_URL } from './site-url.mjs';

export const site = {
  name: 'AEVUM',

  /** Контакти. TODO: замініть заглушки на реальні дані. */
  contacts: {
    email: 'info@aevum.example',
    phone: '+380 00 000 00 00',
    /** Посилання для кнопки телефону (без пробілів) */
    phoneHref: '+380000000000',
    /** Ім'я користувача Telegram без "@" або порожній рядок, щоб приховати */
    telegram: 'aevum_example',
    /** LinkedIn сторінки компанії або порожній рядок */
    linkedin: '',
    /** Пошта для резюме на сторінці «Кар'єра» (порожньо = використовується email вище) */
    careersEmail: '',
  },

  /**
   * Реквізити власника сайту для політики конфіденційності.
   * TODO: заповніть — поки поля порожні, на сторінці /privacy видно підсвічені заглушки.
   */
  legal: {
    /** Повна юридична назва, напр. 'ТОВ «ЕЙВУМ»' або 'ФОП Прізвище Ім’я По батькові' */
    name: '',
    /** Код ЄДРПОУ (для ФОП — РНОКПП за згодою) */
    id: '',
    /** Адреса місцезнаходження */
    address: '',
  },

  /**
   * Google Analytics 4 — Measurement ID у форматі "G-XXXXXXXXXX".
   * Порожній рядок = аналітика вимкнена й банер cookie не показується.
   * Скрипт GA завантажується лише після згоди відвідувача (GDPR).
   */
  gaMeasurementId: '',

  /**
   * Обробка форми заявки:
   *  - 'netlify'  — Netlify Forms (заявки на e-mail + функція для Telegram);
   *  - 'endpoint' — POST на довільну адресу (Formspree, Web3Forms, власний API, CRM);
 *  - 'mailto'   — без сервера: відкриває поштову програму відвідувача із заповненим листом
 *                 на contacts.email (використовується на GitHub Pages, де форми не приймаються).
 * Значення можна задати змінними середовища PUBLIC_FORM_PROVIDER / PUBLIC_FORM_ENDPOINT.
   */
  form: {
    provider: (import.meta.env.PUBLIC_FORM_PROVIDER || 'netlify') as 'netlify' | 'endpoint' | 'mailto',
    endpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT || '') as string,
    netlifyFormName: 'lead',
  },

  /** PDF-презентації продукту (лежать у public/downloads) */
  downloads: {
    uk: withBase('/downloads/aevum-edge-overview-uk.pdf'),
    en: withBase('/downloads/aevum-edge-overview-en.pdf'),
  } as Record<string, string>,
} as const;
