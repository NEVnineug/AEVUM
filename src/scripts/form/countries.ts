/**
 * Довідник країн для поля «Країна» і вибору коду телефону.
 * Назви — з Intl.DisplayNames (мовою сайту); для пошуку додатково враховуються назви англійською,
 * польською, німецькою, російською, ISO-коди та розмовні варіанти (США, Англія, Голландія…).
 * Пошук не чутливий до регістру, діакритики, апострофів і різниці і/и/ї, е/є.
 */
import { getCountries, getCountryCallingCode, type CountryCode } from 'libphonenumber-js';
import { distance } from './util';

export interface Country {
  code: CountryCode;
  name: string;
  dial: string;
  /** нормалізовані назви й синоніми для пошуку */
  keys: string[];
}

/** Часто обирають — показуємо першими */
export const PRIORITY: CountryCode[] = ['UA', 'PL', 'DE', 'CZ', 'SK', 'RO', 'MD', 'LT', 'US', 'GB'];

const EXTRA: Partial<Record<CountryCode, string[]>> = {
  UA: ['укр', 'ukr', 'украина'],
  US: ['usa', 'сша', 'америка', 'штати', 'america', 'united states of america', 'states', 'u s a'],
  GB: ['uk', 'англія', 'британія', 'великобританія', 'велика британія', 'england', 'britain', 'great britain', 'scotland', 'шотландія', 'wales', 'уельс', 'northern ireland'],
  DE: ['германія', 'deutschland', 'germany'],
  NL: ['голландія', 'holland', 'the netherlands', 'нідерланди'],
  CZ: ['чехія', 'czech republic', 'czechia', 'česko', 'чеська республіка'],
  AE: ['оае', 'uae', 'емірати', 'emirates', 'обʼєднані арабські емірати'],
  KR: ['південна корея', 'south korea', 'korea', 'корея'],
  KP: ['північна корея', 'north korea'],
  MD: ['молдавія', 'moldavia'],
  TR: ['туреччина', 'turkey', 'türkiye', 'turkiye'],
  CH: ['швейцарія', 'switzerland'],
  AT: ['австрія'],
  BA: ['боснія'],
  CD: ['конго кіншаса', 'drc', 'дрк'],
  CI: ['кот дівуар', 'ivory coast'],
  VA: ['ватикан', 'vatican'],
  MK: ['македонія', 'macedonia'],
  XK: ['kosovo', 'косово'],
  PS: ['палестина', 'palestine'],
  TW: ['тайвань', 'taiwan'],
  HK: ['гонконг', 'hong kong'],
  LV: ['латвія'],
  EE: ['естонія'],
  GE: ['грузія', 'sakartvelo'],
  BY: ['білорусь', 'беларусь'],
  RU: ['росія', 'рф', 'russian federation'],
};

/** Нормалізація для порівняння */
export const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[’'ʼ`´‘"«»().,]/g, '')
    .replace(/[-–—_/&]+/g, ' ')
    .replace(/[їиы]/g, 'і')
    .replace(/[єэё]/g, 'е')
    .replace(/ґ/g, 'г')
    .replace(/\s+/g, ' ')
    .trim();

const cache = new Map<string, Country[]>();

export function countries(lang: string): Country[] {
  const hit = cache.get(lang);
  if (hit) return hit;
  const dn = (l: string) => {
    try { return new Intl.DisplayNames([l], { type: 'region' }); } catch { return null; }
  };
  const main = dn(lang);
  const others = ['uk', 'en', 'pl', 'de', 'ru'].filter((l) => l !== lang).map(dn).filter(Boolean) as Intl.DisplayNames[];
  const collator = new Intl.Collator(lang);
  const list = getCountries()
    .map((code) => {
      let name = code as string;
      try { name = main?.of(code) ?? code; } catch { /* немає назви */ }
      const keys = new Set<string>([norm(name), code.toLowerCase()]);
      for (const d of others) { try { const n = d.of(code); if (n && n !== code) keys.add(norm(n)); } catch { /* */ } }
      for (const e of EXTRA[code] ?? []) keys.add(norm(e));
      return { code, name, dial: getCountryCallingCode(code) as string, keys: [...keys] };
    })
    // території без власної назви (напр., AC, TA у старих браузерах) — в кінець
    .sort((a, b) => collator.compare(a.name, b.name));
  cache.set(lang, list);
  return list;
}

export const byCode = (lang: string, code: string | undefined | null) =>
  code ? countries(lang).find((c) => c.code === code.toUpperCase()) : undefined;

/** Список для випадного меню: порожній запит — «часто обирають»; інакше за релевантністю */
export function searchCountries(lang: string, query: string, limit = 8): Country[] {
  const q = norm(query);
  const list = countries(lang);
  if (!q) return PRIORITY.map((c) => list.find((x) => x.code === c)!).filter(Boolean);
  const scored: [number, Country][] = [];
  for (const c of list) {
    let best = Infinity;
    for (const [i, k] of c.keys.entries()) {
      // ISO-код — лише точний збіг
      if (k.length === 2 && k === c.code.toLowerCase() && i > 0) { if (k === q) best = Math.min(best, 0.5); continue; }
      let s = Infinity;
      if (k === q) s = 0;
      else if (k.startsWith(q)) s = 1;
      else if (k.split(' ').some((w) => w.startsWith(q))) s = 2;
      else if (q.length >= 3 && k.includes(q)) s = 3;
      if (s < Infinity) best = Math.min(best, s + (i === 0 ? 0 : 0.1));
    }
    if (best < Infinity) scored.push([best + (PRIORITY.includes(c.code) ? -0.2 : 0), c]);
  }
  return scored.sort((a, b) => a[0] - b[0]).slice(0, limit).map(([, c]) => c);
}

export type CountryMatch =
  | { kind: 'exact'; country: Country }
  | { kind: 'guess'; country: Country }
  | { kind: 'none' };

/** Розпізнати введене значення: точний збіг, єдиний варіант за початком або найближчий за написанням */
export function matchCountry(lang: string, query: string): CountryMatch {
  const q = norm(query);
  if (!q) return { kind: 'none' };
  const list = countries(lang);
  const exact = list.find((c) => c.keys.includes(q));
  if (exact) return { kind: 'exact', country: exact };
  const prefix = list.filter((c) => c.keys.some((k) => k.length > 2 && k.startsWith(q)));
  if (q.length >= 3 && prefix.length === 1) return { kind: 'guess', country: prefix[0] };
  let best: Country | undefined;
  let bestD = Infinity;
  const limit = q.length <= 4 ? 1 : q.length <= 8 ? 2 : 3;
  for (const c of list) {
    for (const k of c.keys) {
      if (k.length <= 2) continue;
      const d = distance(q, k);
      if (d <= limit && d < bestD) { best = c; bestD = d; }
    }
  }
  return best ? { kind: 'guess', country: best } : { kind: 'none' };
}
