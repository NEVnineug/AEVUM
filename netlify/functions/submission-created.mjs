/**
 * Netlify event-triggered function: запускається автоматично
 * на кожну нову заявку з Netlify Forms і надсилає її в Telegram.
 *
 * Налаштування (Netlify → Site configuration → Environment variables):
 *   TELEGRAM_BOT_TOKEN — токен бота від @BotFather
 *   TELEGRAM_CHAT_ID   — ID чату/групи, куди надсилати заявки
 */
const LABELS = {
  type: 'Тема',
  name: 'Ім’я',
  company: 'Компанія',
  position: 'Посада',
  country: 'Країна',
  email: 'Email',
  phone: 'Телефон',
  machines: 'Верстатів',
  message: 'Повідомлення',
  language: 'Мова сайту',
  page: 'Сторінка',
};
const TYPES = {
  demo: 'Демонстрація',
  quote: 'Комерційна пропозиція',
  pilot: 'Пілотне партнерство',
  investor: 'Інвестиції',
  partner: 'Партнерство / інтеграція',
  other: 'Інше',
};

const escapeHtml = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

export const handler = async (event) => {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.warn('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not set — skipping Telegram notification');
    return { statusCode: 200, body: 'skipped' };
  }

  let data = {};
  try {
    data = JSON.parse(event.body ?? '{}')?.payload?.data ?? {};
  } catch {
    return { statusCode: 400, body: 'bad payload' };
  }

  const lines = ['<b>🟦 Нова заявка з сайту AEVUM</b>', ''];
  for (const [key, label] of Object.entries(LABELS)) {
    let value = data[key];
    if (!value) continue;
    if (key === 'type') value = TYPES[value] ?? value;
    lines.push(`<b>${label}:</b> ${escapeHtml(value)}`);
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: lines.join('\n'), parse_mode: 'HTML', disable_web_page_preview: true }),
  });
  if (!res.ok) {
    console.error('Telegram error', res.status, await res.text());
    return { statusCode: 502, body: 'telegram error' };
  }
  return { statusCode: 200, body: 'ok' };
};
