/**
 * Доступний випадний список підказок для текстового поля (WAI-ARIA combobox, list autocomplete).
 * Стрілки ↑/↓ — вибір, Enter — підставити, Esc — закрити. Мишею/дотиком — клік по варіанту.
 */
export interface ComboOption {
  value: string;
  label: string;
  /** короткий код праворуч (UA, +380) */
  badge?: string;
}

export interface ComboConfig {
  source: (query: string) => { options: ComboOption[]; title?: string; empty?: string };
  onPick: (o: ComboOption) => void;
  /** показувати список одразу при фокусі (порожнє поле) */
  openOnFocus?: boolean;
}

let uid = 0;

export function combobox(input: HTMLInputElement, cfg: ComboConfig) {
  const id = `combo-${++uid}`;
  const wrap = document.createElement('div');
  wrap.className = 'combo';
  input.replaceWith(wrap);
  wrap.append(input);
  const list = document.createElement('ul');
  list.className = 'combo__list';
  list.id = id;
  list.setAttribute('role', 'listbox');
  list.hidden = true;
  wrap.append(list);

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-controls', id);

  let options: ComboOption[] = [];
  let active = -1;

  const setActive = (i: number) => {
    active = i;
    list.querySelectorAll<HTMLElement>('[role="option"]').forEach((li, j) => {
      const on = j === i;
      li.setAttribute('aria-selected', String(on));
      li.classList.toggle('is-active', on);
      if (on) li.scrollIntoView({ block: 'nearest' });
    });
    if (i >= 0) input.setAttribute('aria-activedescendant', `${id}-${i}`);
    else input.removeAttribute('aria-activedescendant');
  };

  const close = () => {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    setActive(-1);
  };

  const render = () => {
    const res = cfg.source(input.value);
    options = res.options;
    list.textContent = '';
    if (!options.length && !res.empty) return close();
    if (res.title) {
      const t = document.createElement('li');
      t.className = 'combo__title';
      t.setAttribute('role', 'presentation');
      t.textContent = res.title;
      list.append(t);
    }
    if (!options.length && res.empty) {
      const t = document.createElement('li');
      t.className = 'combo__empty';
      t.setAttribute('role', 'presentation');
      t.textContent = res.empty;
      list.append(t);
    }
    options.forEach((o, i) => {
      const li = document.createElement('li');
      li.id = `${id}-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      li.className = 'combo__opt';
      const l = document.createElement('span');
      l.textContent = o.label;
      li.append(l);
      if (o.badge) {
        const b = document.createElement('span');
        b.className = 'combo__badge';
        b.textContent = o.badge;
        li.append(b);
      }
      li.addEventListener('mousedown', (e) => e.preventDefault());
      li.addEventListener('click', () => pick(i));
      list.append(li);
    });
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    setActive(-1);
  };

  const pick = (i: number) => {
    const o = options[i];
    if (!o) return;
    close();
    cfg.onPick(o);
  };

  input.addEventListener('input', render);
  input.addEventListener('focus', () => { if (cfg.openOnFocus || input.value) render(); });
  input.addEventListener('blur', close);
  input.addEventListener('keydown', (e) => {
    const open = !list.hidden;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) render();
      else setActive(Math.min(options.length - 1, active + 1));
    } else if (e.key === 'ArrowUp') {
      if (!open) return;
      e.preventDefault();
      setActive(Math.max(-1, active - 1));
    } else if (e.key === 'Enter') {
      if (open && active >= 0) { e.preventDefault(); pick(active); }
      else if (open) close();
    } else if (e.key === 'Escape') {
      if (open) { e.preventDefault(); e.stopPropagation(); close(); }
    }
  });

  return { close, refresh: render, isOpen: () => !list.hidden };
}
