import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const GATEWAY = "https://connector-gateway.lovable.dev/telegram";
const CHAT_ID = "-5500581244";

function esc(s: unknown): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function clamp(s: unknown, max: number): string {
  return String(s ?? "").slice(0, max);
}

const InputSchema = z.object({ booking_id: z.string().uuid() });

export const notifyBookingTelegram = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }) => {
    const lovableKey = process.env.LOVABLE_API_KEY;
    const tgKey = process.env.TELEGRAM_API_KEY;
    if (!lovableKey || !tgKey) {
      console.error("Telegram connector not configured");
      return { ok: false };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: booking, error } = await supabaseAdmin
      .from("bookings")
      .select("booking_number,status,name,phone,city,address,pest_type,property_type,area,comment,created_at,telegram_notified_at")
      .eq("id", data.booking_id)
      .maybeSingle();

    if (error || !booking) {
      return { ok: false };
    }
    if (booking.telegram_notified_at) {
      return { ok: true, skipped: true };
    }

    // Atomically claim the notification slot — only the first caller proceeds.
    const { data: claimed, error: claimErr } = await supabaseAdmin
      .from("bookings")
      .update({ telegram_notified_at: new Date().toISOString() })
      .eq("id", data.booking_id)
      .is("telegram_notified_at", null)
      .select("id")
      .maybeSingle();
    if (claimErr || !claimed) {
      return { ok: true, skipped: true };
    }

    const date = new Date(booking.created_at as string).toLocaleString("ru-RU", {
      timeZone: "Asia/Bishkek",
    });
    const text =
      `🔔 <b>Новая заявка</b>\n\n` +
      `№: <b>${esc(booking.booking_number ?? "—")}</b>\n` +
      `Статус: ${esc(booking.status ?? "Новая")}\n` +
      `Имя: ${esc(clamp(booking.name, 120))}\n` +
      `Телефон: ${esc(clamp(booking.phone, 40))}\n` +
      `Город: ${esc(clamp(booking.city, 120))}\n` +
      `Адрес: ${esc(clamp(booking.address ?? "—", 500))}\n` +
      `Вредитель: ${esc(clamp(booking.pest_type, 80))}\n` +
      `Тип помещения: ${esc(clamp(booking.property_type, 80))}\n` +
      `Площадь: ${esc(booking.area ?? "—")}\n` +
      `Комментарий: ${esc(clamp(booking.comment ?? "—", 2000))}\n` +
      `Дата заявки: ${esc(date)}`;

    const res = await fetch(`${GATEWAY}/sendMessage`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": tgKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: "HTML",
      }),
    });

    if (!res.ok) {
      const t = await res.text().catch(() => "");
      console.error("Telegram sendMessage failed", res.status, t);
      return { ok: false };
    }
    return { ok: true };
  });
