/**
 * Анімація «набігання» чисел.
 * Видима анімована копія має бути aria-hidden, а остаточне значення —
 * у прихованому для очей тексті (.sr-only), щоб програми читання з екрана
 * не озвучували проміжні кадри.
 */
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** Плавно змінює число від from до to; повертає функцію скасування. */
export function tween(from: number, to: number, duration: number, onUpdate: (v: number) => void): () => void {
  if (reducedMotion() || duration <= 0 || from === to) {
    onUpdate(to);
    return () => {};
  }
  const start = performance.now();
  let raf = requestAnimationFrame(function step(now) {
    const t = Math.min(1, (now - start) / duration);
    onUpdate(t < 1 ? from + (to - from) * easeOut(t) : to);
    if (t < 1) raf = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(raf);
}

/** Викликає cb один раз, коли елемент помітно з'являється на екрані. */
export function onceVisible(el: Element, cb: () => void, threshold = 0.4) {
  if (!('IntersectionObserver' in window)) return cb();
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      cb();
    }
  }, { threshold });
  io.observe(el);
}

/**
 * Анімує всі цілі числа всередині тексту елемента від 0 до їхнього значення,
 * зберігаючи решту символів («5–10×» → «0–0×» … «5–10×»).
 */
export function countUpText(el: HTMLElement, duration = 1400) {
  const final = el.textContent ?? '';
  const parts = final.split(/(\d+)/);
  if (parts.length < 2 || reducedMotion()) return;
  // фіксуємо ширину, щоб сусідні елементи не «стрибали»
  el.style.display = 'inline-block';
  el.style.minWidth = `${el.getBoundingClientRect().width}px`;
  const render = (p: number) => {
    el.textContent = parts.map((x, i) => (i % 2 ? String(Math.round(Number(x) * p)) : x)).join('');
  };
  render(0);
  onceVisible(el, () => tween(0, 1, duration, render));
}
