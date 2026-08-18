import { env } from "./env";

export interface ContactInquiry {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

function formatMessage(data: ContactInquiry): string {
  const lines = [
    "Нова заявка з форми контактів — GEFEST (портфоліо-демо Nord Blank)",
    `Ім'я: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Телефон: ${data.phone}` : null,
    `Повідомлення: ${data.message}`,
  ].filter(Boolean);
  return lines.join("\n");
}

export async function notifyInquiry(data: ContactInquiry): Promise<void> {
  if (!env.RESEND_API_KEY || !env.CONTACT_NOTIFY_EMAIL) {
    console.log(
      "[notify] RESEND_API_KEY або CONTACT_NOTIFY_EMAIL не задано, лист не надсилається:\n",
      formatMessage(data)
    );
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "GEFEST — портфоліо Nord Blank <onboarding@resend.dev>",
        to: env.CONTACT_NOTIFY_EMAIL,
        reply_to: data.email,
        subject: "Нова заявка з форми контактів — GEFEST (демо)",
        text: formatMessage(data),
      }),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error("[notify] Resend dispatch failed", response.status, body);
    }
  } catch (error) {
    console.error("[notify] Resend dispatch failed", error);
  }
}
