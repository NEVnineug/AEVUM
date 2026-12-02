import { defaultLocale, locales, type Locale } from './config';
import uk from './uk';
import en from './en';

export { defaultLocale, locales, localeLabels, type Locale } from './config';
export type Dict = typeof uk;

const dictionaries: Record<Locale, Dict> = { uk, en };

export function getDict(lang: Locale): Dict {
  return dictionaries[lang] ?? dictionaries[defaultLocale];
}

/** Шляхи для getStaticPaths у src/pages/[...locale]/*.astro */
export function localeStaticPaths() {
  return locales.map((lang) => ({
    params: { locale: lang === defaultLocale ? undefined : lang },
    props: { lang },
  }));
}

/** Повертає локалізований шлях: localizePath('/product', 'en') → '/en/product/' */
export function localizePath(path: string, lang: Locale): string {
  let clean = path.startsWith('/') ? path : `/${path}`;
  if (!clean.endsWith('/')) clean += '/'; // збігається з форматом збірки (directory) і sitemap
  if (lang === defaultLocale) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Визначає мову та «чистий» шлях з URL */
export function parsePath(pathname: string): { lang: Locale; path: string } {
  const parts = pathname.split('/').filter(Boolean);
  const first = parts[0] as Locale | undefined;
  if (first && (locales as readonly string[]).includes(first) && first !== defaultLocale) {
    return { lang: first, path: '/' + parts.slice(1).join('/') };
  }
  return { lang: defaultLocale, path: '/' + parts.join('/') };
}
