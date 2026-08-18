import { NextRequest, NextResponse } from "next/server";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";
import { isNonEmptyString, isValidEmail } from "@/lib/validate";
import { notifyInquiry } from "@/lib/notify";

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);

  if (isRateLimited(`kontakty:${ip}`)) {
    return NextResponse.json(
      { error: "Забагато запитів. Спробуйте, будь ласка, пізніше." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некоректні дані форми." }, { status: 400 });
  }

  // Honeypot: боти заповнюють це приховане поле. Імітуємо успіх без обробки.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  if (!isNonEmptyString(body.name, 200)) {
    return NextResponse.json({ error: "Вкажіть, будь ласка, ім'я." }, { status: 400 });
  }

  if (!isValidEmail(body.email)) {
    return NextResponse.json({ error: "Вкажіть коректну електронну адресу." }, { status: 400 });
  }

  if (!isNonEmptyString(body.message, 4000)) {
    return NextResponse.json({ error: "Напишіть, будь ласка, повідомлення." }, { status: 400 });
  }

  await notifyInquiry({
    name: body.name as string,
    email: body.email as string,
    phone: typeof body.phone === "string" ? body.phone : undefined,
    message: body.message as string,
  });

  return NextResponse.json({ ok: true });
}
