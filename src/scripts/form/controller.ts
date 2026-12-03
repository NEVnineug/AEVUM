/**
 * Поведінка форми заявки: перевірка полів, підказки, виправлення, чернетка, надсилання.
 *
 * Принцип «хвалимо рано, сваримо пізно»: помилку показуємо після виходу з поля (або при надсиланні),
 * а коли вона вже показана — оновлюємо під час введення, щоб людина бачила, що виправила.
 */
import type { CountryCode } from 'libphonenumber-js';
import { combobox } from './combobox';
import { byCode, matchCountry, searchCountries } from './countries';
import { domainSuggestions, validateEmail } from './email';
import { detectCountry, dialOf, formatTyping, nationalPart, phoneInfo, validatePhone, type PhoneResult } from './phone';
import { validateCompany, validateMessage, validateName, validatePosition } from './text';
import { collapse, err, fill, ok, type Result } from './util';

type Dict = Record<string, string>;
interface Msgs {
  lang: string;
  v: Record<string, Dict | string> & { fix: string; apply: string; required: string; consent: string };
  counter: string;
  summary: string;
  countryNoResults: string;
  countryCommon: string;
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
interface Field {
  key: string;
  el: HTMLElement;
  input: Control;
  msg: HTMLElement | null;
  touched: boolean;
  validate: () => Result;
}

const DRAFT_FIELDS = ['name', 'company', 'position', 'country', 'country_code', 'email', 'phone', 'phone_country', 'machines', 'message'];
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 2000;

export function initContactForm(form: HTMLFormElement) {
  const M: Msgs = JSON.parse(form.querySelector('[data-form-msgs]')?.textContent ?? '{}');
  const lang = M.lang ?? 'uk';
  const nameOf = (c: CountryCode) => byCode(lang, c)?.name ?? c;
  const draftKey = `aevum-form-draft:${lang}`;
  const params = new URLSearchParams(location.search);

  const q = <T extends Element>(sel: string) => form.querySelector<T>(sel);
  const ctl = (name: string) => form.elements.namedItem(name) as Control;

  // ---------- Тема звернення ----------
  const type = params.get('type');
  if (type) {
    const radio = q<HTMLInputElement>(`input[name="type"][value="${CSS.escape(type)}"]`);
    if (radio) radio.checked = true;
  }
  const typeValue = () => (q<HTMLInputElement>('input[name="type"]:checked')?.value ?? '');
  const page = q<HTMLInputElement>('[data-page]');
  if (page) page.value = location.href;

  // ---------- Повідомлення ----------
  const text = (key: string, code: string, p?: Record<string, string | number>) => {
    const group = M.v[key];
    const tpl = (typeof group === 'object' ? group[code] : undefined) ?? (key === 'consent' ? M.v.consent : code === 'required' ? M.v.required : (M.v.email as Dict).invalid);
    return fill(tpl, p);
  };

  const fields = new Map<string, Field>();

  const setFix = (f: Field, value: string) => {
    if (f.key === 'country') pickCountry(value);
    else f.input.value = value;
    f.touched = true;
    show(f, f.validate());
    if (f.key === 'phone') afterPhone(f.validate());
    f.input.focus();
    saveDraft();
  };

  /** Показати стан поля */
  const show = (f: Field, r: Result) => {
    const c = r.check;
    const filled = f.input instanceof HTMLInputElement && f.input.type === 'checkbox' ? f.input.checked : !!f.input.value.trim();
    f.el.classList.toggle('is-error', c?.level === 'error');
    f.el.classList.toggle('is-warn', c?.level === 'warn');
    f.el.classList.toggle('is-valid', !c && filled);
    f.input.setAttribute('aria-invalid', String(c?.level === 'error'));
    if (!f.msg) return;
    // той самий текст — не перебудовуємо (інакше клік по «Виправити» після виходу з поля загубиться)
    const sig = c ? `${c.level}|${c.code}|${JSON.stringify(c.params ?? {})}|${c.fix ?? ''}` : '';
    if (f.msg.dataset.sig === sig && (sig || !f.msg.textContent)) return;
    f.msg.dataset.sig = sig;
    f.msg.textContent = '';
    if (!c) return;
    const t = document.createElement('span');
    t.textContent = text(f.key, c.code, c.params);
    f.msg.append(t);
    if (c.fix) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'field__fix';
      // якщо значення вже є в тексті («Можливо, ви мали на увазі …?») — коротка кнопка
      b.textContent = c.params && 'value' in c.params ? M.v.fix : fill(M.v.apply, { value: c.fix });
      const fix = c.fix;
      b.addEventListener('click', () => setFix(f, fix));
      f.msg.append(b);
    }
  };

  const clearState = (f: Field) => {
    f.el.classList.remove('is-error', 'is-warn', 'is-valid');
    f.input.setAttribute('aria-invalid', 'false');
    if (f.msg) { f.msg.textContent = ''; f.msg.dataset.sig = ''; }
  };

  const register = (key: string, validate: () => Result, opts: { normalizeOnBlur?: boolean } = {}) => {
    const el = q<HTMLElement>(`[data-field="${key}"]`);
    const input = el?.querySelector<Control>('[data-main]');
    if (!el || !input) return undefined;
    const f: Field = { key, el, input, msg: el.querySelector('.field__msg'), touched: false, validate };
    fields.set(key, f);
    input.addEventListener('input', () => {
      const r = f.validate();
      // уже показана помилка/підказка — оновлюємо наживо; нова помилка — лише після виходу з поля
      if (el.classList.contains('is-error') || el.classList.contains('is-warn')) {
        if (r.check?.level === 'warn' && !el.classList.contains('is-warn')) clearState(f);
        else show(f, r);
      } else if (r.check) {
        el.classList.remove('is-valid');
      }
      saveDraft();
    });
    const leave = () => {
      if (!f.input.value && !f.touched) return; // просто пройшли повз порожнє поле
      f.touched = true;
      const r = f.validate();
      if (f.key === 'phone') afterPhone(r);
      // телефон показуємо в національному форматі поруч із кодом країни; повний номер — при надсиланні
      const display = f.key === 'phone' && (r as PhoneResult).national && (r as PhoneResult).country === cc?.value ? (r as PhoneResult).national! : r.value;
      if (opts.normalizeOnBlur !== false && r.check?.level !== 'error' && display !== f.input.value && !(f.input instanceof HTMLSelectElement)) {
        f.input.value = display;
        saveDraft();
      }
      show(f, r);
    };
    if (input instanceof HTMLInputElement && input.type === 'checkbox') {
      // згоду перевіряємо при зміні та надсиланні, а не коли її просто проминули клавішею Tab
      input.addEventListener('change', () => { f.touched = true; show(f, f.validate()); });
    } else {
      input.addEventListener('blur', () => setTimeout(leave, 0));
    }
    return f;
  };

  // ---------- Текстові поля ----------
  register('name', () => validateName(ctl('name').value));
  register('company', () => validateCompany(ctl('company').value));
  register('position', () => validatePosition(ctl('position').value));

  // ---------- Email + підказки доменів ----------
  const email = register('email', () => {
    const v = ctl('email').value;
    return v.trim() ? validateEmail(v) : err('', 'required');
  });
  if (email && email.input instanceof HTMLInputElement) {
    const input = email.input;
    combobox(input, {
      source: (v) => ({ options: domainSuggestions(v).map((s) => ({ value: s, label: s })) }),
      onPick: (o) => {
        input.value = o.value;
        email.touched = true;
        show(email, email.validate());
        saveDraft();
      },
    });
  }

  // ---------- Країна ----------
  const countryCode = q<HTMLInputElement>('[data-country-code]');
  const country = register('country', () => {
    const v = collapse(ctl('country').value);
    if (!v) {
      if (countryCode) countryCode.value = '';
      return ok('');
    }
    const m = matchCountry(lang, v);
    if (m.kind === 'exact') {
      if (countryCode) countryCode.value = m.country.code;
      return ok(m.country.name);
    }
    if (countryCode) countryCode.value = '';
    if (m.kind === 'guess') return { value: v, check: { level: 'error', code: 'guess', params: { value: m.country.name }, fix: m.country.name } };
    return err(v, 'unknown');
  });
  const pickCountry = (name: string) => {
    if (!country) return;
    country.input.value = name;
    country.touched = true;
    const r = country.validate();
    show(country, r);
    // телефон ще порожній і код країни не обирали вручну — підставляємо код цієї країни
    const code = countryCode?.value as CountryCode | '';
    if (code && phone && !phone.input.value.trim() && !ccTouched) setCc(code);
    saveDraft();
  };
  if (country && country.input instanceof HTMLInputElement) {
    combobox(country.input, {
      openOnFocus: true,
      source: (v) => {
        let list = searchCountries(lang, v);
        // нічого не знайшлося за початком — пропонуємо найближчу за написанням (Germny → Німеччина)
        if (!list.length && v.trim().length >= 4) {
          const m = matchCountry(lang, v);
          if (m.kind !== 'none') list = [m.country];
        }
        return {
          options: list.map((c) => ({ value: c.name, label: c.name, badge: c.code })),
          title: v.trim() ? undefined : M.countryCommon,
          empty: v.trim() ? M.countryNoResults : undefined,
        };
      },
      onPick: (o) => pickCountry(o.value),
    });
  }

  // ---------- Телефон ----------
  const cc = q<HTMLSelectElement>('[data-phone-cc]');
  const ccWrap = cc?.closest<HTMLElement>('.phone__cc');
  let ccTouched = false;
  const updateCcView = () => {
    if (!cc) return;
    const code = cc.value as CountryCode | '';
    const codeEl = q<HTMLElement>('[data-cc-code]');
    const dialEl = q<HTMLElement>('[data-cc-dial]');
    if (codeEl) codeEl.textContent = code || '—';
    if (dialEl) dialEl.textContent = code ? dialOf(code) : '+';
    const input = ctl('phone') as HTMLInputElement;
    if (input) {
      const info = code ? phoneInfo(code) : phoneInfo('UA');
      input.placeholder = code ? info.national : info.international;
    }
  };
  const setCc = (code: CountryCode, flash = false) => {
    if (!cc || cc.value === code || !cc.querySelector(`option[value="${code}"]`)) return;
    cc.value = code;
    updateCcView();
    if (flash && ccWrap) {
      ccWrap.classList.remove('is-flash');
      void ccWrap.offsetWidth;
      ccWrap.classList.add('is-flash');
    }
  };
  // для англомовної версії — код країни з мови браузера (en-GB → GB, de-DE → DE)
  if (cc && !cc.value) {
    for (const l of navigator.languages ?? []) {
      const region = l.split('-')[1]?.toUpperCase();
      if (region && /^[A-Z]{2}$/.test(region) && cc.querySelector(`option[value="${region}"]`)) { cc.value = region; break; }
    }
  }
  updateCcView();

  const phone = register('phone', () => validatePhone(ctl('phone').value, (cc?.value ?? '') as CountryCode | '', nameOf));
  /** Після успішної перевірки телефону: виставити код країни; заповнити порожню «Країну» */
  const afterPhone = (r: Result & { country?: CountryCode }) => {
    if (!r.country) return;
    if (cc && cc.value !== r.country) setCc(r.country, true);
    if (!r.check && country && !country.input.value.trim()) {
      const c = byCode(lang, r.country);
      if (c) {
        country.input.value = c.name;
        if (countryCode) countryCode.value = c.code;
        country.touched = true;
        show(country, country.validate());
      }
    }
  };
  if (phone && phone.input instanceof HTMLInputElement) {
    const input = phone.input;
    input.addEventListener('input', (e) => {
      const ie = e as InputEvent;
      // форматуємо лише коли дописують у кінець — щоб не збивати курсор посеред номера
      if (ie.inputType?.startsWith('insert') && input.selectionStart === input.value.length) {
        const formatted = formatTyping(input.value, (cc?.value ?? '') as CountryCode | '');
        if (formatted !== input.value) input.value = formatted;
      }
      const detected = detectCountry(input.value);
      if (detected) setCc(detected, true);
    });
    cc?.addEventListener('change', () => {
      ccTouched = true;
      updateCcView();
      if (input.value.trim()) {
        // номер із «+» іншої країни, а людина свідомо обрала інший код — лишаємо цифри після старого коду
        const national = nationalPart(input.value);
        if (national && detectCountry(input.value) !== cc.value) input.value = national;
        phone.touched = true;
        const r = phone.validate() as PhoneResult;
        afterPhone(r);
        if (!r.check) input.value = r.national && r.country === cc.value ? r.national : r.value;
        show(phone, r);
      }
      saveDraft();
      input.focus();
    });
  }

  // ---------- Повідомлення ----------
  const msgReq = q<HTMLElement>('[data-msg-req]');
  const counter = q<HTMLElement>('[data-count]');
  const message = register('message', () =>
    validateMessage(ctl('message').value, { required: typeValue() === 'other', min: MESSAGE_MIN, max: MESSAGE_MAX }),
  );
  const updateCounter = () => {
    if (!counter || !message) return;
    const n = message.input.value.length;
    counter.textContent = n ? fill(M.counter, { n, max: MESSAGE_MAX }) : '';
    counter.classList.toggle('is-near', n > MESSAGE_MAX * 0.9);
  };
  message?.input.addEventListener('input', updateCounter);
  const syncType = () => {
    const req = typeValue() === 'other';
    if (msgReq) msgReq.hidden = !req;
    if (message) {
      message.input.toggleAttribute('required', req);
      message.input.setAttribute('aria-required', String(req));
      if (message.touched || message.el.classList.contains('is-error')) show(message, message.validate());
    }
  };
  form.querySelectorAll<HTMLInputElement>('input[name="type"]').forEach((r) => r.addEventListener('change', () => { syncType(); saveDraft(); }));
  syncType();

  // ---------- Згода ----------
  register('consent', () => ((ctl('consent') as HTMLInputElement).checked ? ok('yes') : err('', 'required')));

  // ---------- Чернетка (на випадок перезавантаження чи переходу на іншу сторінку) ----------
  const draftNote = q<HTMLElement>('[data-draft]');
  let saveTimer = 0;
  function saveDraft() {
    clearTimeout(saveTimer);
    saveTimer = window.setTimeout(() => {
      const data: Record<string, string> = { type: typeValue() };
      let any = false;
      for (const k of DRAFT_FIELDS) {
        const el = ctl(k);
        if (!el) continue;
        data[k] = el.value;
        if (el.value && !['phone_country', 'country_code'].includes(k)) any = true;
      }
      try {
        if (any) sessionStorage.setItem(draftKey, JSON.stringify(data));
        else sessionStorage.removeItem(draftKey);
      } catch { /* приватний режим */ }
    }, 250);
  }
  const clearDraft = () => { try { sessionStorage.removeItem(draftKey); } catch { /* */ } };

  const resetForm = () => {
    form.reset();
    if (countryCode) countryCode.value = '';
    fields.forEach((f) => { f.touched = false; clearState(f); });
    ccTouched = false;
    updateCcView();
    updateCounter();
    syncType();
    summary.hidden = true;
  };

  // ---------- Підсумок помилок ----------
  const summary = q<HTMLElement>('[data-summary]')!;
  const renderSummary = (bad: Field[]) => {
    summary.textContent = '';
    if (!bad.length) { summary.hidden = true; return; }
    const p = document.createElement('p');
    p.textContent = M.summary;
    const ul = document.createElement('ul');
    bad.forEach((f) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${f.input.id}`;
      a.textContent = f.el.dataset.label ?? f.key;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        f.input.focus({ preventScroll: true });
        f.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      li.append(a);
      ul.append(li);
    });
    summary.append(p, ul);
    summary.hidden = false;
  };

  const validateAll = () => {
    const bad: Field[] = [];
    fields.forEach((f) => {
      f.touched = true;
      const r = f.validate();
      if (f.key === 'phone') afterPhone(r);
      const pr = r as PhoneResult;
      const display = f.key === 'phone' && pr.national && pr.country === cc?.value ? pr.national : r.value;
      if (r.check?.level !== 'error' && display !== f.input.value && !(f.input instanceof HTMLSelectElement) && f.key !== 'consent') f.input.value = display;
      show(f, r);
      if (r.check?.level === 'error') bad.push(f);
    });
    renderSummary(bad);
    return bad;
  };
  // після виправлення всіх полів — сховати підсумок
  form.addEventListener('focusout', () => setTimeout(() => {
    if (summary.hidden) return;
    const still = [...fields.values()].filter((f) => f.el.classList.contains('is-error'));
    renderSummary(still);
  }, 0));

  // ---------- Надсилання ----------
  const status = q<HTMLElement>('[data-status]')!;
  const success = q<HTMLElement>('[data-success]')!;
  const error = q<HTMLElement>('[data-error]')!;
  const submit = q<HTMLButtonElement>('[data-submit]')!;
  const submitLabel = q<HTMLElement>('[data-submit-label]')!;
  const defaultLabel = submitLabel.textContent;

  const showSuccess = () => {
    form.classList.add('is-sent');
    status.hidden = false;
    success.hidden = false;
    error.hidden = true;
    clearDraft();
    status.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  if (params.get('sent') === '1') showSuccess();
  else {
    // відновити чернетку
    try {
      const raw = sessionStorage.getItem(draftKey);
      if (raw) {
        const data = JSON.parse(raw) as Record<string, string>;
        if (data.type) {
          const radio = q<HTMLInputElement>(`input[name="type"][value="${CSS.escape(data.type)}"]`);
          if (radio && !type) radio.checked = true;
        }
        for (const k of DRAFT_FIELDS) {
          const el = ctl(k);
          if (el && typeof data[k] === 'string') el.value = data[k];
        }
        updateCcView();
        updateCounter();
        syncType();
        fields.forEach((f) => {
          if (f.key === 'consent' || !f.input.value) return;
          f.touched = true;
          show(f, f.validate());
        });
        if (draftNote) draftNote.hidden = false;
      }
    } catch { /* пошкоджена чернетка — ігноруємо */ }
  }
  q('[data-draft-clear]')?.addEventListener('click', () => {
    resetForm();
    clearDraft();
    if (draftNote) draftNote.hidden = true;
    (fields.get('name')?.input as HTMLElement | undefined)?.focus();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = validateAll();
    if (bad.length) {
      bad[0].input.focus({ preventScroll: true });
      bad[0].el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    submit.disabled = true;
    submitLabel.textContent = submit.dataset.sending ?? '…';
    // у заявку — повний міжнародний номер (+380 67 123 4567), а не національний формат із поля
    const data = new FormData(form);
    const fullPhone = phone?.validate().value;
    if (fullPhone) data.set('phone', fullPhone);
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;

    if (form.dataset.provider === 'mailto') {
      // Без сервера: збираємо лист із заповнених полів і відкриваємо поштову програму
      const lines: string[] = [];
      const typeLabel = q<HTMLInputElement>('input[name="type"]:checked')?.nextElementSibling?.textContent?.trim() ?? '';
      if (typeLabel) lines.push(`${q('.cform__types legend')?.textContent?.trim()}: ${typeLabel}`);
      fields.forEach((f) => {
        if (f.key === 'consent') return;
        const value = f.key === 'phone' ? String(data.get('phone') ?? '') : f.input.value.trim();
        if (!value) return;
        const label = f.el.dataset.label ?? f.key;
        lines.push(f.input instanceof HTMLTextAreaElement ? `\n${label}:\n${value}` : `${label}: ${value}`);
      });
      const subject = `${form.dataset.mailtoSubject} — ${typeLabel} — ${String(data.get('company') ?? '').trim()}`;
      location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      form.querySelectorAll<HTMLElement>('[data-success-title], [data-success-text]').forEach((el) => {
        el.textContent = el.dataset.mailtoText ?? el.textContent;
      });
      q<HTMLElement>('[data-mailto-fallback]')!.hidden = false;
      showSuccess();
      submit.disabled = false;
      submitLabel.textContent = defaultLabel;
      gtag?.('event', 'generate_lead', { form_type: data.get('type'), method: 'mailto' });
      return;
    }
    try {
      let res: Response;
      if (form.dataset.provider === 'endpoint' && form.dataset.endpoint) {
        res = await fetch(form.dataset.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      } else {
        const body = new URLSearchParams(data as unknown as Record<string, string>).toString();
        res = await fetch(import.meta.env.BASE_URL, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
      }
      if (!res.ok) throw new Error(String(res.status));
      resetForm();
      showSuccess();
      gtag?.('event', 'generate_lead', { form_type: data.get('type') });
    } catch {
      status.hidden = false;
      error.hidden = false;
    } finally {
      submit.disabled = false;
      submitLabel.textContent = defaultLabel;
    }
  });

  q('[data-again]')?.addEventListener('click', () => {
    form.classList.remove('is-sent');
    status.hidden = true;
    success.hidden = true;
    resetForm();
    if (draftNote) draftNote.hidden = true;
    history.replaceState(null, '', location.pathname + '#form');
  });
}
