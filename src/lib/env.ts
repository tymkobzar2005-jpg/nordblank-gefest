import { isValidEmail } from "./validate";

/**
 * Демо-проєкт (портфоліо Nord Blank), не бойовий сайт GEFEST.
 *
 * CONTACT_NOTIFY_EMAIL навмисно не має захардкодженого фолбеку на реальну
 * поштову скриньку GEFEST — якщо змінна не задана на Vercel, лист просто не
 * відправляється (заявка логується на сервері). Це запобігає випадковому
 * надсиланню тестових/демо-заявок на справжню поштову скриньку клієнта.
 */
function readOptionalEmail(value: string | undefined): string | undefined {
  if (!value) return undefined;
  return isValidEmail(value) ? value : undefined;
}

export const env = {
  RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
  CONTACT_NOTIFY_EMAIL: readOptionalEmail(process.env.CONTACT_NOTIFY_EMAIL),
};
