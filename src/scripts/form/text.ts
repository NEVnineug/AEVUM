/** Перевірка текстових полів: ім'я, компанія, посада, повідомлення. */
import { badChars, collapse, err, ok, warn, type Result } from './util';

const LATIN = /\p{Script=Latin}/u;
const CYR = /\p{Script=Cyrillic}/u;
const APOS = /[’'ʼ`´‘]/g;

/** Іван Петренко-Коваль, O’Connor, J. R. R. Tolkien */
const NAME_OK = /[\p{L}\p{M} .’'ʼ`´‘-]/u;

/** Велика перша літера в кожній частині: «іван петренко-коваль» → «Іван Петренко-Коваль» */
const titleCase = (s: string) =>
  s.toLocaleLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, sep: string, ch: string) => sep + ch.toLocaleUpperCase());

/** Слово, у якому змішані латиниця й кирилиця (зазвичай — не та розкладка або «латинська і») */
const mixedWord = (s: string) => s.split(/[\s-]+/).find((w) => LATIN.test(w) && CYR.test(w));

export function validateName(raw: string, { max = 80 } = {}): Result {
  let v = collapse(raw).replace(/\s*-\s*/g, '-').replace(APOS, '’');
  if (!v) return err('', 'required');
  if (/\d/.test(v)) return err(v, 'digits');
  const bad = badChars(v, NAME_OK);
  if (bad) return err(v, 'chars', { chars: bad });
  const letters = (v.match(/\p{L}/gu) ?? []).length;
  if (!letters) return err(v, 'noLetters');
  if (letters < 2) return err(v, 'tooShort');
  if (v.length > max) return err(v, 'tooLong', { max });
  if (/^[-’.]|[-’]$/.test(v) || /[-’.]{2,}/.test(v.replace(/\. /g, '.'))) return err(v, 'chars', { chars: '«-» «’»' });
  // «ІВАН ПЕТРЕНКО» або «іван петренко» → «Іван Петренко»
  if (letters > 2 && (v === v.toLocaleLowerCase() || v === v.toLocaleUpperCase())) v = titleCase(v);
  const mixed = mixedWord(v);
  if (mixed) return warn(v, 'mixed', { word: mixed });
  if (/(\p{L})\1{3,}/u.test(v)) return warn(v, 'repeat');
  if (!/\s/.test(v.replace(/\.$/, ''))) return warn(v, 'oneWord');
  return ok(v);
}

export function validateCompany(raw: string, { max = 120 } = {}): Result {
  const v = collapse(raw);
  if (!v) return err('', 'required');
  const bad = badChars(v, /[^<>{}[\]\\^~|=]/u);
  if (bad) return err(v, 'chars', { chars: bad });
  if (!/[\p{L}\p{N}]/u.test(v)) return err(v, 'noAlnum');
  if ((v.match(/[\p{L}\p{N}]/gu) ?? []).length < 2) return err(v, 'tooShort');
  if (v.length > max) return err(v, 'tooLong', { max });
  const mixed = mixedWord(v);
  // ТОВ «Меблі», Ltd., GmbH — латиниця з кирилицею в різних словах — нормально; в одному слові — підозріло
  if (mixed && mixed.length > 2) return warn(v, 'mixed', { word: mixed });
  return ok(v);
}

export function validatePosition(raw: string, { max = 80 } = {}): Result {
  const v = collapse(raw);
  if (!v) return ok('');
  const bad = badChars(v, /[\p{L}\p{M}\p{N} .,’'ʼ`/&()+-]/u);
  if (bad) return err(v, 'chars', { chars: bad });
  if (!/\p{L}/u.test(v)) return err(v, 'noLetters');
  if (v.length > max) return err(v, 'tooLong', { max });
  return ok(v);
}

export function validateMessage(raw: string, { required = false, min = 10, max = 2000 } = {}): Result {
  const v = raw.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!v) return required ? err('', 'required') : ok('');
  if (v.length > max) return err(v, 'tooLong', { max, n: v.length });
  if (required && (v.match(/[\p{L}\p{N}]/gu) ?? []).length < min) return err(v, 'tooShort', { min });
  return ok(v);
}
