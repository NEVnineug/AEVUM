/**
 * Перевірка email: пояснює, чого саме бракує (символу @, домену, доменної зони…),
 * пропонує виправлення (кома замість крапки, gmail → gmail.com, gmial.com → gmail.com,
 * адреса набрана в українській розкладці) і підказує поширені поштові домени.
 */
import { badChars, distance, err, ok, warn, type Result } from './util';

/** Поширені поштові сервіси (для підказок і пошуку описок) */
export const POPULAR_DOMAINS = [
  'gmail.com', 'ukr.net', 'i.ua', 'meta.ua', 'outlook.com', 'hotmail.com', 'icloud.com', 'yahoo.com',
  'proton.me', 'protonmail.com', 'bigmir.net', 'email.ua', 'live.com', 'me.com', 'gmx.de', 'gmx.net',
  'web.de', 't-online.de', 'wp.pl', 'onet.pl', 'o2.pl', 'interia.pl', 'seznam.cz', 'mail.com', 'aol.com',
  'googlemail.com', 'yahoo.co.uk', 'outlook.de', 'hotmail.co.uk',
];

/** Описки в доменній зоні */
const TLD_TYPOS: Record<string, string> = {
  con: 'com', cmo: 'com', ocm: 'com', vom: 'com', xom: 'com', comm: 'com', coom: 'com', cpm: 'com', cim: 'com', cok: 'com', clm: 'com', copm: 'com',
  ner: 'net', nte: 'net', nett: 'net', met: 'net',
  ogr: 'org', orh: 'org', prg: 'org',
  uaa: 'ua', ue: 'ua',
};

/** Українська/російська розкладка → латинська (той самий фізичний ряд клавіш) */
const LAYOUT: Record<string, string> = {
  й: 'q', ц: 'w', у: 'e', к: 'r', е: 't', н: 'y', г: 'u', ш: 'i', щ: 'o', з: 'p', х: '[', ї: ']', ъ: ']',
  ф: 'a', і: 's', ы: 's', в: 'd', а: 'f', п: 'g', р: 'h', о: 'j', л: 'k', д: 'l', ж: ';', є: "'", э: "'",
  я: 'z', ч: 'x', с: 'c', м: 'v', и: 'b', т: 'n', ь: 'm', б: ',', ю: '.', ґ: '`', ё: '`',
  '"': '@', '№': '#',
};
const fromLayout = (s: string) =>
  [...s].map((ch) => {
    const low = ch.toLowerCase();
    const m = LAYOUT[low];
    return m === undefined ? ch : ch !== low ? m.toUpperCase() : m;
  }).join('');

const LOCAL_OK = /[A-Za-z0-9!#$%&'*+/=?^_`{|}~.-]/;
const DOMAIN_OK = /[a-z0-9.-]/;

/** Лише синтаксис (без підказок про описки) — для перевірки запропонованих виправлень */
export const isEmail = (s: string) => {
  if (s.length > 254) return false;
  const m = /^([A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*)@((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,24}|xn--[a-z0-9-]{2,59}))$/i.exec(s);
  return !!m && m[1].length <= 64;
};

/** Найближчий популярний домен, якщо введений схожий на нього (описка) */
function typoDomain(domain: string): string | undefined {
  if (POPULAR_DOMAINS.includes(domain)) return undefined;
  let best: string | undefined;
  let bestD = Infinity;
  for (const d of POPULAR_DOMAINS) {
    const dist = distance(domain, d);
    const limit = d.length >= 9 ? 2 : 1;
    if (dist <= limit && dist < bestD) { best = d; bestD = dist; }
  }
  // gmail.com.ua, gmail.co → gmail.com
  if (!best) {
    const sld = domain.split('.')[0];
    const hit = POPULAR_DOMAINS.find((d) => d.split('.')[0] === sld && ['gmail', 'outlook', 'hotmail', 'icloud', 'yahoo', 'ukr', 'proton', 'protonmail'].includes(sld));
    if (hit && !domain.endsWith('.' + hit.split('.').slice(1).join('.'))) best = hit;
  }
  return best;
}

export function validateEmail(raw: string): Result {
  let v = raw.trim().replace(/^mailto:/i, '').replace(/[＠]/g, '@').replace(/^<(.*)>$/, '$1');
  if (!v) return ok('');
  // ivan(at)gmail.com, ivan [at] gmail.com, ivan собака gmail.com
  const atWord = /\s*(?:\(at\)|\[at\]|\{at\}|\s+at\s+|\s+собака\s+)\s*/i;
  if (!v.includes('@') && atWord.test(v)) {
    const fix = v.replace(atWord, '@').replace(/\s*(?:\(dot\)|\[dot\]|\s+dot\s+)\s*/gi, '.');
    return err(v, 'noAt', undefined, isEmail(fix) ? fix.toLowerCase() : undefined);
  }

  // Набрано в українській розкладці (йцукен)
  if (/[а-яіїєґёыэъ]/i.test(v)) {
    // пропонуємо перекладку лише якщо кирилицею набрано й домен (або «@» вийшов із «"»),
    // інакше це, найпевніше, справжнє ім'я кирилицею: іван@gmail.com
    const domainPart = v.includes('@') ? v.slice(v.lastIndexOf('@') + 1) : v;
    const conv = fromLayout(v);
    if (/[а-яіїєґёыэъ"]/i.test(domainPart) && isEmail(conv)) return err(v, 'layout', { value: conv.toLowerCase() }, conv.toLowerCase());
    return err(v, 'cyrillic');
  }

  // Пробіли всередині
  if (/\s/.test(v)) {
    const joined = v.replace(/\s+/g, '');
    return err(v, 'spaces', undefined, isEmail(joined) ? joined : undefined);
  }

  const at = v.split('@').length - 1;
  if (at === 0) {
    // ivanpetrenkogmail.com → ivanpetrenko@gmail.com
    const low = v.toLowerCase();
    const dom = POPULAR_DOMAINS.find((d) => low.endsWith(d) && low.length > d.length);
    const fix = dom ? v.slice(0, v.length - dom.length).replace(/[.\-_]$/, '') + '@' + dom : undefined;
    return err(v, 'noAt', undefined, fix && isEmail(fix) ? fix : undefined);
  }
  if (at > 1) {
    const fix = v.replace(/@{2,}/g, '@');
    return err(v, 'manyAt', undefined, fix.split('@').length === 2 && isEmail(fix) ? fix : undefined);
  }

  const [local, domainRaw] = v.split('@');
  if (!local) return err(v, 'noLocal');
  if (!domainRaw) return err(v, 'noDomain');

  const domain = domainRaw.toLowerCase();
  v = `${local}@${domain}`;

  if (v.length > 254 || local.length > 64) return err(v, 'tooLong');

  const lBad = badChars(local, LOCAL_OK);
  if (lBad) {
    const fix = local.replace(/,/g, '.');
    return err(v, 'localChars', { chars: lBad }, fix !== local && isEmail(`${fix}@${domain}`) ? `${fix}@${domain}` : undefined);
  }
  if (/^\.|\.$|\.\./.test(local)) {
    const fix = local.replace(/\.{2,}/g, '.').replace(/^\.|\.$/g, '');
    return err(v, 'localDots', undefined, fix && isEmail(`${fix}@${domain}`) ? `${fix}@${domain}` : undefined);
  }

  if (domain.includes(',')) {
    const fix = `${local}@${domain.replace(/,/g, '.')}`;
    return err(v, 'comma', undefined, isEmail(fix) ? fix : undefined);
  }
  const dBad = badChars(domain, DOMAIN_OK);
  if (dBad) return err(v, 'domainChars', { chars: dBad });
  if (/^\.|\.$|\.\./.test(domain)) {
    const fix = `${local}@${domain.replace(/\.{2,}/g, '.').replace(/^\.|\.$/g, '')}`;
    return err(v, 'domainDots', undefined, isEmail(fix) ? fix : undefined);
  }
  if (!domain.includes('.')) {
    // gmail → gmail.com, ukr → ukr.net
    const hit = POPULAR_DOMAINS.find((d) => d.split('.')[0] === domain) ?? (() => {
      const near = POPULAR_DOMAINS.find((d) => distance(d.split('.')[0], domain) <= 1 && domain.length >= 4);
      return near;
    })();
    return err(v, 'noTld', undefined, hit ? `${local}@${hit}` : undefined);
  }

  const labels = domain.split('.');
  if (labels.some((l) => l.startsWith('-') || l.endsWith('-'))) return err(v, 'hyphen');
  if (labels.some((l) => l.length > 63)) return err(v, 'tooLong');
  const tld = labels[labels.length - 1];
  if (TLD_TYPOS[tld] && TLD_TYPOS[tld] !== tld) {
    const fixed = `${local}@${labels.slice(0, -1).join('.')}.${TLD_TYPOS[tld]}`;
    return err(v, 'badTld', { tld }, fixed);
  }
  if (!/^(?:[a-z]{2,24}|xn--[a-z0-9-]{2,59})$/.test(tld)) {
    return err(v, 'badTld', { tld });
  }

  if (!isEmail(v)) return err(v, 'invalid');

  const typo = typoDomain(domain);
  if (typo) return warn(v, 'typo', { value: `${local}@${typo}` }, `${local}@${typo}`);

  return ok(v);
}

/** Підказки доменів після «@» */
export function domainSuggestions(value: string, limit = 6): string[] {
  const i = value.indexOf('@');
  if (i < 1 || value.indexOf('@', i + 1) !== -1 || /\s/.test(value)) return [];
  const local = value.slice(0, i);
  const typed = value.slice(i + 1).toLowerCase();
  if (POPULAR_DOMAINS.includes(typed)) return [];
  return POPULAR_DOMAINS.filter((d) => d.startsWith(typed)).slice(0, limit).map((d) => `${local}@${d}`);
}
