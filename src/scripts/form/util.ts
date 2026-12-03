/** Спільні типи й утиліти для валідації форми заявки. */

export type Level = 'error' | 'warn';

export interface Check {
  /** error — блокує надсилання; warn — лише підказка */
  level: Level;
  /** ключ повідомлення у t.form.v.<поле>.<code> */
  code: string;
  /** підстановки для {плейсхолдерів} у тексті */
  params?: Record<string, string | number>;
  /** запропоноване виправлене значення (кнопка «Виправити» / «Так, …») */
  fix?: string;
}

export interface Result {
  /** нормалізоване значення (підставляється в поле після виходу з нього) */
  value: string;
  check?: Check;
}

export const ok = (value: string): Result => ({ value });
export const err = (value: string, code: string, params?: Check['params'], fix?: string): Result => ({
  value,
  check: { level: 'error', code, params, fix },
});
export const warn = (value: string, code: string, params?: Check['params'], fix?: string): Result => ({
  value,
  check: { level: 'warn', code, params, fix },
});

/** Прибирає зайві пробіли (у т. ч. нерозривні) */
export const collapse = (s: string) => s.replace(/[\s\u00a0\u2000-\u200b\u202f\u205f\u3000\ufeff]+/g, " ").trim();

/** Відстань між рядками (Левенштейн + перестановка сусідніх літер: gmial → gmail = 1) */
export function distance(a: string, b: string): number {
  if (a === b) return 0;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** Унікальні символи, що не пройшли перевірку, — для повідомлення «Недопустимі символи: …» */
export function badChars(s: string, allowed: RegExp): string {
  const out = new Set<string>();
  for (const ch of s) if (!allowed.test(ch)) out.add(ch === ' ' ? '␣' : ch);
  return [...out].slice(0, 6).map((c) => `«${c}»`).join(' ');
}

/** Підставляє {ключі} у шаблон повідомлення */
export const fill = (tpl: string, params: Record<string, string | number> = {}) =>
  tpl.replace(/\{(\w+)\}/g, (_, k) => (k in params ? String(params[k]) : `{${k}}`));
