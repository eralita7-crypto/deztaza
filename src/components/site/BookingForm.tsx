import { useState } from "react";
import { CheckCircle2, Send, Loader2, Info } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { appendBookingToSheet } from "@/lib/sheets.functions";
import { notifyBookingTelegram } from "@/lib/telegram.functions";
import { toast } from "sonner";

const PEST_OPTIONS = ["Тараканы", "Клопы", "Муравьи", "Грызуны", "Блохи", "Осы", "Запахи", "Другое"];
const PREMISE_OPTIONS = ["Квартира", "Дом", "Офис", "Ресторан / кафе", "Магазин", "Склад", "Производство", "Другое"];



export function BookingForm({ className = "" }: { className?: string }) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const fd = new FormData(form);

    const name = String(fd.get("name") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const city = String(fd.get("city") ?? "").trim();
    const address = String(fd.get("address") ?? "").trim();
    const pest_type = String(fd.get("pest") ?? "").trim();
    const property_type = String(fd.get("premise") ?? "").trim();
    const areaRaw = String(fd.get("area") ?? "").trim();
    const comment = String(fd.get("comment") ?? "").trim();

    if (!name || name.length > 120) { toast.error("Укажите имя (до 120 символов)"); return; }
    if (!phone || phone.length < 3 || phone.length > 40) { toast.error("Укажите корректный телефон"); return; }
    if (!city || city.length > 120) { toast.error("Укажите город"); return; }
    if (!address || address.length > 500) { toast.error("Укажите адрес (до 500 символов)"); return; }
    if (!pest_type) { toast.error("Выберите вид вредителя"); return; }
    if (!property_type) { toast.error("Выберите тип помещения"); return; }
    const area = areaRaw ? Number(areaRaw) : null;
    if (area !== null && (!Number.isFinite(area) || area < 1 || area > 1_000_000)) {
      toast.error("Площадь указана некорректно"); return;
    }
    if (comment.length > 2000) { toast.error("Комментарий слишком длинный"); return; }

    setSubmitting(true);
    const bookingId = (globalThis.crypto?.randomUUID?.() ?? "") as string;
    const { error } = await supabase
      .from("bookings")
      .insert({
        id: bookingId,
        name, phone, city, address, pest_type, property_type, area,
        comment: comment || null,
      });
    setSubmitting(false);

    if (error) {
      toast.error("Не удалось отправить заявку. Пожалуйста, попробуйте позже или свяжитесь с нами по телефону.");
      return;
    }

    setSent(true);
    form.reset();
    toast.success("Спасибо! Ваша заявка успешно отправлена. Наш специалист свяжется с вами в ближайшее время.");
    appendBookingToSheet({ data: { booking_id: bookingId } })
      .catch((err: unknown) => console.error("Google Sheets append failed", err));
    notifyBookingTelegram({ data: { booking_id: bookingId } })
      .catch((err: unknown) => console.error("Telegram notify failed", err));

    setTimeout(() => setSent(false), 8000);
  }

  return (
    <form onSubmit={onSubmit} className={`card-surface bg-white p-7 sm:p-10 ${className}`}>
      {sent && (
        <div className="mb-6 flex items-start gap-3 p-4 rounded-lg bg-accent border border-brand/30">
          <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
          <p className="text-sm font-medium text-foreground">Спасибо! Ваша заявка успешно отправлена. Наш специалист свяжется с вами в ближайшее время.</p>
        </div>
      )}
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Имя" name="name" required />
        <Field label="Телефон" name="phone" type="tel" required placeholder="+996 ___ __ __ __" />
        <Field label="Город" name="city" required defaultValue="Бишкек" />
        <Field label="Адрес" name="address" required maxLength={500} placeholder="Улица, дом, квартира, ориентир (если есть)" />
        <Select label="Вид вредителя" name="pest" required options={PEST_OPTIONS} />
        <Select label="Тип помещения" name="premise" required options={PREMISE_OPTIONS} />
        <Field label="Площадь, м²" name="area" type="number" min={1} required />
      </div>
      <div className="mt-5">
        <label htmlFor="comment" className="block text-sm font-semibold mb-1.5">Комментарий</label>
        <textarea id="comment" name="comment" rows={4} maxLength={2000} className="w-full rounded-lg border border-input bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition" />
      </div>
      <div className="mt-5 flex items-start gap-2.5 p-3.5 rounded-lg bg-muted/60 border border-border">
        <Info className="w-4 h-4 text-brand shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          Точная дата и время обработки и цена согласовываются с менеджером после подтверждения заявки.
        </p>
      </div>
      <button type="submit" disabled={submitting} className="btn-primary mt-7 w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed">
        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {submitting ? "Отправка..." : "Отправить заявку"}
      </button>
      <p className="mt-4 text-xs text-muted-foreground">Нажимая «Отправить», вы соглашаетесь с обработкой ваших данных для связи с вами.</p>
    </form>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const { label, id, ...rest } = props;
  const fieldId = id ?? rest.name;
  return (
    <div>
      <label htmlFor={fieldId} className="block text-sm font-semibold mb-1.5">{label}</label>
      <input id={fieldId} {...rest} className="w-full rounded-lg border border-input bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition" />
    </div>
  );
}

function Select({ label, name, required, options }: { label: string; name: string; required?: boolean; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold mb-1.5">{label}</label>
      <select id={name} name={name} required={required} defaultValue="" className="w-full rounded-lg border border-input bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition">
        <option value="" disabled>— Выберите —</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
