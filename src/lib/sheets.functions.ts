import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const GATEWAY = "https://connector-gateway.lovable.dev/google_sheets/v4";
// v4 key — adds the "Адрес" column after "Город"
const SETTING_KEY = "bookings_spreadsheet_id_v4";
const SHEET_NAME = "Заявки";
const HEADERS = [
  "№ заявки",
  "Статус",
  "Дата создания",
  "Имя",
  "Телефон",
  "Город",
  "Адрес",
  "Вид вредителя",
  "Тип помещения",
  "Площадь (м²)",
  "Комментарий",
  "Дата выезда",
  "Время выезда",
  "Ответственный сотрудник",
];
const STATUS_VALUES = ["Новая", "Назначена", "В работе", "Завершена", "Отменена"];
const RANGE = "A:N";

const InputSchema = z.object({ booking_id: z.string().uuid() });

function clamp(s: unknown, max: number): string {
  return String(s ?? "").slice(0, max);
}

function authHeaders() {
  const lovableKey = process.env.LOVABLE_API_KEY;
  const connKey = process.env.GOOGLE_SHEETS_API_KEY;
  if (!lovableKey || !connKey) throw new Error("Google Sheets connector is not configured");
  return {
    Authorization: `Bearer ${lovableKey}`,
    "X-Connection-Api-Key": connKey,
    "Content-Type": "application/json",
  };
}

async function gfetch(path: string, init: RequestInit) {
  const res = await fetch(`${GATEWAY}${path}`, { ...init, headers: { ...authHeaders(), ...(init.headers || {}) } });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Google Sheets ${res.status}: ${text}`);
  }
  return res.json();
}

async function createSpreadsheet(): Promise<string> {
  const data = await gfetch(`/spreadsheets`, {
    method: "POST",
    body: JSON.stringify({
      properties: { title: "DEZ TAZA — Заявки" },
      sheets: [{ properties: { title: SHEET_NAME } }],
    }),
  });
  const id = data.spreadsheetId as string;
  const url = (data.spreadsheetUrl as string) ?? `https://docs.google.com/spreadsheets/d/${id}/edit`;
  const sheetId = data.sheets?.[0]?.properties?.sheetId ?? 0;
  await gfetch(
    `/spreadsheets/${id}/values/${encodeURIComponent(SHEET_NAME)}!A1:N1?valueInputOption=USER_ENTERED`,
    { method: "PUT", body: JSON.stringify({ values: [HEADERS] }) },
  );
  // Apply dropdown (data validation) to the Статус column (column B = index 1) from row 2 onward.
  await gfetch(`/spreadsheets/${id}:batchUpdate`, {
    method: "POST",
    body: JSON.stringify({
      requests: [
        {
          setDataValidation: {
            range: {
              sheetId,
              startRowIndex: 1,
              startColumnIndex: 1,
              endColumnIndex: 2,
            },
            rule: {
              condition: {
                type: "ONE_OF_LIST",
                values: STATUS_VALUES.map((v) => ({ userEnteredValue: v })),
              },
              strict: true,
              showCustomUi: true,
            },
          },
        },
      ],
    }),
  }).catch((err) => console.error("Status dropdown setup failed", err));
  await notifySpreadsheetCreated(url).catch((err) => console.error("Notify email failed", err));
  return id;
}

async function notifySpreadsheetCreated(url: string) {
  const lovableKey = process.env.LOVABLE_API_KEY;
  const resendKey = process.env.RESEND_API_KEY;
  const to = "eralita7@gmail.com";
  if (!lovableKey || !resendKey) return;
  const res = await fetch("https://connector-gateway.lovable.dev/resend/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": resendKey,
    },
    body: JSON.stringify({
      from: "DEZ TAZA <onboarding@resend.dev>",
      to: [to],
      subject: "Google-таблица для заявок создана (v4)",
      html: `<p>Создана новая Google-таблица для заявок DEZ TAZA (добавлена колонка «Адрес»).</p><p><a href="${url}">Открыть таблицу</a></p><p>${url}</p>`,
    }),
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    console.error("Resend error", res.status, t);
  }
}

async function getOrCreateSpreadsheetId(): Promise<string> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin
    .from("app_settings")
    .select("value")
    .eq("key", SETTING_KEY)
    .maybeSingle();
  if (data?.value) return data.value;
  const id = await createSpreadsheet();
  await supabaseAdmin.from("app_settings").upsert({ key: SETTING_KEY, value: id });
  return id;
}

type BookingRow = {
  booking_number: string | null;
  status: string;
  created_at: string;
  name: string;
  phone: string;
  city: string;
  address: string;
  pest_type: string;
  property_type: string;
  area: number | null;
  comment: string | null;
  scheduled_date: string | null;
  scheduled_time: string | null;
  assigned_employee: string | null;
};

function bookingToRow(b: BookingRow): (string | number)[] {
  return [
    clamp(b.booking_number ?? "", 20),
    clamp(b.status ?? "Новая", 40),
    new Date(b.created_at).toISOString(),
    clamp(b.name, 120),
    clamp(b.phone, 40),
    clamp(b.city, 120),
    clamp(b.address ?? "", 500),
    clamp(b.pest_type, 80),
    clamp(b.property_type, 80),
    b.area ?? "",
    clamp(b.comment ?? "", 2000),
    clamp(b.scheduled_date ?? "", 20),
    clamp(b.scheduled_time ?? "", 40),
    clamp(b.assigned_employee ?? "", 120),
  ];
}

const SELECT_COLS =
  "booking_number,status,name,phone,city,address,pest_type,property_type,area,comment,created_at,scheduled_date,scheduled_time,assigned_employee";

export const appendBookingToSheet = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: booking, error } = await supabaseAdmin
      .from("bookings")
      .select(`${SELECT_COLS},sheet_synced_at`)
      .eq("id", data.booking_id)
      .maybeSingle();
    if (error || !booking) return { ok: false };
    if ((booking as { sheet_synced_at?: string | null }).sheet_synced_at) {
      return { ok: true, skipped: true };
    }

    // Atomically claim the sync slot — only the first caller proceeds.
    const { data: claimed, error: claimErr } = await supabaseAdmin
      .from("bookings")
      .update({ sheet_synced_at: new Date().toISOString() })
      .eq("id", data.booking_id)
      .is("sheet_synced_at", null)
      .select("id")
      .maybeSingle();
    if (claimErr || !claimed) {
      return { ok: true, skipped: true };
    }

    const id = await getOrCreateSpreadsheetId();
    const row = bookingToRow(booking as unknown as BookingRow);
    await gfetch(
      `/spreadsheets/${id}/values/${encodeURIComponent(SHEET_NAME)}!${RANGE}:append?valueInputOption=USER_ENTERED`,
      { method: "POST", body: JSON.stringify({ values: [row] }) },
    );
    return { ok: true };
  });
