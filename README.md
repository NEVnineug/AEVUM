# AEVUM — корпоративний сайт

Багатосторінковий презентаційний сайт компанії **AEVUM** та продукту **AEVUM Edge** —
роботизованої системи автоматичної подачі плит у крайколичкувальний верстат.

- **Технології:** [Astro](https://astro.build) (статичний сайт), чистий CSS, мінімум JavaScript
- **Мови:** українська (основна, `/`) та англійська (`/en/`), архітектура готова до польської
- **Стиль:** індустріальний, естетика інженерного креслення; світла й темна теми
- **Хостинг:** GitHub Pages (публікується автоматично) або Netlify (форма заявок + Telegram)

**Переглянути сайт:** https://nevnineug.github.io/AEVUM/

> У репозиторії лежить **вихідний код**, а не готові сторінки, тому файлу `index.html` тут немає.
> Готовий сайт (з `index.html` для кожної сторінки) збирається командою `npm run build` у теку `dist/`.
> На GitHub це робиться автоматично — див. розділ «GitHub Pages» нижче.

## Сторінки

| Сторінка | UA | EN | Зміст |
|---|---|---|---|
| Головна | `/` | `/en/` | Позиціонування, проблема, рішення, переваги, як це працює, для кого, етап розробки, заклик |
| AEVUM Edge | `/product` | `/en/product` | Огляд, інтерактивна схема вузлів, анімований принцип роботи, компоненти, характеристики, інтеграція, калькулятор витрат, розвиток, FAQ |
| Технології | `/technology` | `/en/technology` | Технологічні напрямки, інженерні принципи, рівні системи |
| Про компанію | `/about` | `/en/about` | Місія та бачення, підхід, **команда**, етапи розвитку, бачення індустрії, партнерство |
| Контакти | `/contact` | `/en/contact` | Форма заявки (тема: демо / пропозиція / пілот / інвестиції / партнерство), прямі контакти |
| Політика конфіденційності | `/privacy` | `/en/privacy` | Шаблон політики (GDPR) |
| 404 | — | — | Двомовна сторінка помилки |

Посилання з параметром `?type=` автоматично обирають тему заявки, наприклад
`/contact?type=pilot#form` або `/en/contact?type=investor#form`.

## Швидкий старт

Потрібен Node.js ≥ 22.

```bash
npm install
```

```bash
npm run dev
```

Сайт відкриється на http://localhost:4321.

```bash
npm run build
```

Готовий сайт з’явиться в теці `dist/`.

## Де що редагувати

| Що | Файл |
|---|---|
| **Усі тексти українською** | `src/i18n/uk.ts` |
| **Усі тексти англійською** | `src/i18n/en.ts` |
| **Команда** (імена, ролі, фото, LinkedIn) | `src/data/team.ts` |
| Email, телефон, Telegram, LinkedIn, Google Analytics, обробка форми | `src/config/site.ts` |
| Домен сайту (для SEO, sitemap, Open Graph) | `src/config/site-url.mjs` |
| Зображення | `src/assets/images/` |
| Кольори, шрифти, відступи | `src/styles/global.css` (змінні в `:root`; кольори темної теми — у блоках `[data-theme="dark"]`) |
| Логотип (векторні контури) | `src/assets/brand/logo-paths.mjs` |

### Команда

Відкрийте `src/data/team.ts`. Кожна людина — окремий блок з іменем, роллю та коротким описом
українською та англійською. Фото: покладіть файл у `src/assets/team/` (квадратне, від 800×800 px)
і підключіть через `import` — приклад є в коментарі у файлі. Без фото показується монограма з ініціалів.

### Фото та рендери

Зараз використано концептуальний рендер (з нього прибрано логотип стороннього виробника верстата).
Коли з’являться власні рендери чи фото, замініть файли в `src/assets/images/` з тими ж іменами —
Astro автоматично створить оптимізовані AVIF/WebP-версії.

## Світла й темна теми

Перемикач (місяць / сонце) — у шапці, на телефоні — у меню. За замовчуванням сайт
підлаштовується під тему системи відвідувача, а вибір вручну запам’ятовується в браузері.
Кольори темної теми задаються в `src/styles/global.css`: там два однакові блоки змінних
(`@media (prefers-color-scheme: dark)` і `:root[data-theme="dark"]`), змінюйте обидва.
PDF-презентація завжди генерується у світлій темі.

## Лінійні анімації в секціях

Під підписами секцій (ліва колонка, лише на широких екранах) — мінімалістичні лінійні анімації.
Усі вони в `src/components/LineArt.astro`. Підключаються параметром `art` у `SectionHead`
(наприклад, `<SectionHead ... art="gauge" />`), а в довгих секціях — компонентом `ArtRail`
(малюнок «прилипає» під час прокрутки). Щоб прибрати анімацію з секції, видаліть `art="..."`.

## Форма заявок і Telegram

За замовчуванням використовується **Netlify Forms**:

1. Задеплойте сайт на Netlify. Форма `lead` з’явиться в розділі **Forms** автоматично.
2. Email-сповіщення: Netlify → *Forms → Form notifications → Add notification → Email notification*.
3. Telegram:
   - створіть бота через [@BotFather](https://t.me/BotFather) і отримайте токен;
   - додайте бота в потрібний чат/групу та дізнайтеся `chat_id` (наприклад, через `@userinfobot`
     або `https://api.telegram.org/bot<TOKEN>/getUpdates`);
   - у Netlify → *Site configuration → Environment variables* додайте `TELEGRAM_BOT_TOKEN` і `TELEGRAM_CHAT_ID`.

   Функція `netlify/functions/submission-created.mjs` надсилатиме кожну нову заявку в Telegram.

**Інший хостинг або CRM.** У `src/config/site.ts` встановіть `form.provider: 'endpoint'` та
`form.endpoint` — адресу сервісу (Formspree, Web3Forms, вебхук CRM, власний API). Форма надішле
дані методом POST (`multipart/form-data`).

## Google Analytics

Вкажіть Measurement ID (`G-XXXXXXXXXX`) у `src/config/site.ts` → `gaMeasurementId`.
Аналітика завантажується **лише після згоди відвідувача** в cookie-банері (вимога GDPR для ЄС).
Відправлена заявка фіксується як подія `generate_lead`.

## PDF-презентація

Кнопки «Завантажити презентацію (PDF)» ведуть на `public/downloads/aevum-edge-overview-{uk,en}.pdf`.
Ці файли генеруються автоматично з тих самих текстів, що й сайт (службова сторінка `/brochure`).
Після зміни текстів перегенеруйте їх:

```bash
npm i -D playwright && npx playwright install chromium
```

```bash
npm run build && npm run pdf && npm run build
```

Якщо є власна дизайнерська презентація — просто замініть PDF-файли в `public/downloads/`.

## Брендові файли

`node scripts/generate-assets.mjs` перегенеровує favicon, іконки, OG-зображення для соцмереж
(`public/og-image-{uk,en}.jpg`) та SVG-логотипи в `public/brand/` (чорні й білі, вертикальні й горизонтальні).

## Додавання польської мови

1. Скопіюйте `src/i18n/en.ts` у `src/i18n/pl.ts` і перекладіть (TypeScript підкаже, якщо щось пропущено).
2. У `src/i18n/config.ts` додайте `'pl'` до `locales` і мітку в `localeLabels`.
3. У `src/i18n/index.ts` підключіть словник: `import pl from './pl'` → `{ uk, en, pl }`.
4. У `src/data/team.ts` додайте поля `pl` для кожної людини.
5. У `astro.config.mjs` додайте `pl: 'pl-PL'` у налаштування sitemap.

Сторінки `/pl/...` з’являться автоматично, перемикач мов оновиться сам.

## GitHub Pages

Сайт публікується автоматично через GitHub Actions (`.github/workflows/deploy-pages.yml`)
після кожного push у головну гілку. Адреса: **https://nevnineug.github.io/AEVUM/**

- **Перше налаштування (один раз):** *Settings → Pages → Build and deployment → Source:* **GitHub Actions**.
- **Хід публікації:** вкладка **Actions** → «Deploy to GitHub Pages» (зелена галочка = сайт оновлено, ~1–2 хв).
- **Запустити вручну:** Actions → «Deploy to GitHub Pages» → **Run workflow**.
- **Свій домен:** *Settings → Pages → Custom domain*. Підпапка `/AEVUM` і адреса сайту в SEO-тегах
  підлаштуються автоматично під час наступної публікації.

**Форма заявок на GitHub Pages.** GitHub Pages не вміє приймати форми, тому там форма за замовчуванням
відкриває поштову програму відвідувача з уже заповненим листом на email із `src/config/site.ts`.
Щоб заявки надходили напряму (і їх можна було пересилати в Telegram/CRM), зареєструйтеся у
[Formspree](https://formspree.io) чи [Web3Forms](https://web3forms.com) і в
*Settings → Secrets and variables → Actions → Variables* додайте:
`FORM_PROVIDER` = `endpoint` і `FORM_ENDPOINT` = адреса форми (наприклад, `https://formspree.io/f/xxxxxxx`).

Підпапка й адреса сайту задаються змінними `BASE_PATH` і `SITE_URL` під час збірки
(див. `src/config/site-url.mjs`); локально й на Netlify сайт працює з кореня `/`.

## Деплой

**GitHub Pages:** див. розділ вище.

**Netlify:** підключіть репозиторій — налаштування збірки вже є в `netlify.toml`.

**Інші варіанти:** Cloudflare Pages, Vercel, GitHub Pages чи будь-який хостинг статики —
команда збірки `npm run build`, тека публікації `dist`. Для форми в цьому випадку використайте
`form.provider: 'endpoint'`.

## Чек-лист перед запуском

- [ ] Домен у `src/config/site-url.mjs`
- [ ] Реальні email, телефон, Telegram у `src/config/site.ts`
- [ ] Команда: імена, ролі, описи, фото в `src/data/team.ts`
- [ ] Google Analytics ID
- [ ] Змінні `TELEGRAM_BOT_TOKEN` і `TELEGRAM_CHAT_ID` у Netlify
- [ ] Email-сповіщення про заявки в Netlify Forms
- [ ] Перевірити політику конфіденційності з юристом
- [ ] Замінити рендер на власні візуалізації чи фото, коли будуть готові
- [ ] Перегенерувати PDF після фінальних правок текстів

## Структура проєкту

```
src/
  pages/[...locale]/   маршрути (одна сторінка = обидві мови)
  views/               шаблони сторінок
  components/          шапка, футер, форма, калькулятор, схеми, команда, етапи
  i18n/                тексти (uk.ts, en.ts) і мовні утиліти
  data/team.ts         команда
  config/              контакти, аналітика, форма, домен
  assets/              зображення та логотип
  styles/global.css    дизайн-система
public/                favicon, OG-зображення, PDF, логотипи
netlify/functions/     пересилання заявок у Telegram
.github/workflows/     автоматична публікація на GitHub Pages
scripts/               генерація PDF і брендових файлів
```
