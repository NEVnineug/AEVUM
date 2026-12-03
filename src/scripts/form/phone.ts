/**
 * Перевірка й форматування телефону (libphonenumber-js, компактні метадані).
 * Знає довжину номера та коди операторів кожної країни, розпізнає країну за «+код»,
 * перетворює «00» на «+», прибирає зайвий «0» після коду країни, форматує номер під час введення.
 */
import {
  AsYouType,
  Metadata,
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumberFromString,
  validatePhoneNumberLength,
  type CountryCode,
} from 'libphonenumber-js';
import examples from 'libphonenumber-js/mobile/examples';
import { err, ok, type Result } from './util';

export interface PhoneResult extends Result {
  /** країна, визначена за номером (для перемикання коду) */
  country?: CountryCode;
  /** номер у форматі E.164 (+380671234567) */
  e164?: string;
  /** національний формат для показу в полі поруч із вибраним кодом країни (067 123 4567) */
  national?: string;
}

const ALLOWED = /^\+?[\d\s().\-/]*$/;

export const dialOf = (c: CountryCode) => '+' + getCountryCallingCode(c);

/** Приклад номера та очікувана кількість цифр після коду країни */
export function phoneInfo(c: CountryCode) {
  const ex = getExampleNumber(c, examples);
  const m = new Metadata();
  m.selectNumberingPlan(c);
  const lengths: number[] = m.numberingPlan?.possibleLengths() ?? [];
  const n = ex?.nationalNumber.length ?? lengths[0] ?? 0;
  const min = Math.min(...lengths);
  const max = Math.max(...lengths);
  return {
    national: ex?.formatNational() ?? '',
    international: ex?.formatInternational() ?? '',
    n,
    /** чи можна казати «потрібно N цифр», а не «зазвичай N» */
    exact: lengths.length > 0 && n === min && max - min <= 1,
    prefix: (m.numberingPlan as unknown as { nationalPrefix?: () => string | undefined })?.nationalPrefix?.() ?? '',
  };
}

/** Форматування під час введення */
export function formatTyping(raw: string, country?: CountryCode | ''): string {
  if (!ALLOWED.test(raw.trim()) || !/\d/.test(raw)) return raw;
  let s = raw.trim();
  if (s.startsWith('00')) s = '+' + s.slice(2);
  const out = s.startsWith('+') ? new AsYouType().input(s) : country ? new AsYouType(country).input(s) : s;
  return out || raw;
}

/** Країна за номером у міжнародному форматі (+380…, 00380…), поки його вводять */
export function detectCountry(raw: string): CountryCode | undefined {
  let s = raw.replace(/[\s().\-/]/g, '');
  if (s.startsWith('00')) s = '+' + s.slice(2);
  if (!/^\+\d+$/.test(s)) return undefined;
  const a = new AsYouType();
  a.input(s);
  return a.getCountry() ?? undefined;
}

/** Цифри після коду країни для номера у форматі «+…» (щоб перенести їх під інший код) */
export function nationalPart(raw: string): string | undefined {
  let s = raw.replace(/[\s().\-/]/g, '');
  if (s.startsWith('00')) s = '+' + s.slice(2);
  if (!/^\+\d+$/.test(s)) return undefined;
  const a = new AsYouType();
  a.input(s);
  const code = a.getCallingCode();
  return code ? s.slice(1 + code.length) : undefined;
}

/** Цифри номера після коду країни / національного префікса — для повідомлення «введено N цифр» */
function nationalDigits(digits: string, intl: boolean, c: CountryCode | undefined, info: ReturnType<typeof phoneInfo> | undefined) {
  if (!c || !info) return digits.length;
  const dial = getCountryCallingCode(c);
  if (intl || (digits.startsWith(dial) && digits.length > info.n)) digits = digits.slice(dial.length);
  if (info.prefix && digits.startsWith(info.prefix) && digits.length > 1) digits = digits.slice(info.prefix.length);
  return digits.length;
}

export function validatePhone(raw: string, selected: CountryCode | '' | undefined, nameOf: (c: CountryCode) => string): PhoneResult {
  const v = raw.trim();
  if (!v) return ok('');
  if (!ALLOWED.test(v)) {
    const letters = v.replace(/[\d\s().\-/+]/g, '');
    return err(v, /\+/.test(v.slice(1)) ? 'plus' : 'chars', { chars: [...new Set(letters)].slice(0, 5).map((c) => `«${c}»`).join(' ') });
  }
  let s = v.replace(/[\s().\-/]/g, '');
  if (s.startsWith('00')) s = '+' + s.slice(2);
  const intl = s.startsWith('+');
  const digits = s.replace('+', '');
  if (!digits) return err(v, 'tooShortBare');

  let country: CountryCode | undefined = selected || undefined;
  if (intl) {
    const a = new AsYouType();
    a.input(s);
    const cc = a.getCallingCode();
    if (!cc) {
      if (digits.length < 3) return err(v, 'tooShortBare');
      return err(v, 'invalidCountry', { code: '+' + digits.slice(0, 3) });
    }
    // країна за номером; для спільних кодів (+1, +7, +44…) — уточнюється за довшим номером
    const parsed = parsePhoneNumberFromString(s);
    country = parsed?.country ?? a.getCountry() ?? (selected && getCountryCallingCode(selected) === cc ? selected : undefined);
    if (!country) {
      // невідома конкретна країна спільного коду — перевіряємо хоча б довжину
      const len = validatePhoneNumberLength(s);
      if (len === 'TOO_SHORT') return err(v, 'tooShortBare');
      if (len === 'TOO_LONG') return err(v, 'tooLongBare');
    }
  } else if (!country) {
    return err(v, 'noCountry');
  }

  // UA: стара міжміська «8 0…» → «0…»
  if (country === 'UA' && !intl && /^80\d{9}$/.test(digits)) {
    const fixed = parsePhoneNumberFromString(digits.slice(1), 'UA');
    if (fixed?.isValid()) return { ...err(v, 'oldPrefix', undefined, fixed.formatInternational()), country };
  }

  const info = country ? phoneInfo(country) : undefined;
  const len = intl ? validatePhoneNumberLength(s) : validatePhoneNumberLength(s, country);
  const got = nationalDigits(digits, intl, country, info);
  const params: Record<string, string | number> = country
    ? { dial: dialOf(country), country: nameOf(country), n: info!.n, got }
    : {};
  if (len === 'TOO_SHORT' || (info?.exact && got < info.n) || (len === 'INVALID_LENGTH' && got < (info?.n ?? 0))) {
    return { ...err(v, info?.exact ? 'tooShort' : 'tooShortApprox', params), country };
  }
  if (len === 'TOO_LONG' || len === 'INVALID_LENGTH' || (info?.exact && got > info.n)) {
    return { ...err(v, info?.exact ? 'tooLong' : 'tooLongApprox', params), country };
  }
  if (len === 'INVALID_COUNTRY') return err(v, 'noCountry');
  if (len === 'NOT_A_NUMBER') return err(v, 'tooShortBare');

  const p = intl ? parsePhoneNumberFromString(s) : parsePhoneNumberFromString(s, country);
  if (!p || !p.isValid()) {
    return { ...err(v, 'invalid', params), country: p?.country ?? country };
  }
  return { value: p.formatInternational(), country: p.country ?? country, e164: p.number, national: p.formatNational() };
}
