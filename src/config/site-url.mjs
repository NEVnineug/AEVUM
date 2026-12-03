/**
 * Адреса сайту (для canonical, hreflang, sitemap, Open Graph).
 *
 * SITE_URL  — домен. Замініть заглушку на справжній домен перед публікацією.
 * BASE_PATH — підпапка, в якій відкривається сайт. Для власного домену це "/".
 *             Для GitHub Pages (https://<user>.github.io/<repo>/) це "/<repo>".
 *
 * Обидва значення можна перевизначити змінними середовища під час збірки
 * (так робить .github/workflows/deploy-pages.yml для GitHub Pages).
 */
const env = globalThis.process?.env ?? {};

export const SITE_URL = env.SITE_URL || 'https://aevum.example';
export const BASE_PATH = env.BASE_PATH || '/';
