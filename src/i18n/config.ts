/**
 * Мови сайту.
 * Щоб додати польську:
 *   1. створіть src/i18n/pl.ts (скопіюйте en.ts і перекладіть);
 *   2. додайте 'pl' у масив locales та в dictionaries (src/i18n/index.ts);
 *   3. додайте мітку в localeLabels і код у astro.config.mjs (sitemap).
 */
export const defaultLocale = 'uk' as const;
export const locales = ['uk', 'en'] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, { short: string; name: string; htmlLang: string; og: string }> = {
  uk: { short: 'UA', name: 'Українська', htmlLang: 'uk', og: 'uk_UA' },
  en: { short: 'EN', name: 'English', htmlLang: 'en', og: 'en_US' },
};
