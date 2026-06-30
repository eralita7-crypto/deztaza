import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck, Clock, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { BookingForm } from "@/components/site/BookingForm";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Онлайн-бронирование обработки — DEZ TAZA" },
      { name: "description", content: "Оставьте онлайн-заявку на санитарную обработку DEZ TAZA. Перезваниваем в течение 15 минут, бесплатная консультация и подбор препарата." },
      { property: "og:title", content: "Онлайн-бронирование обработки — DEZ TAZA" },
      { property: "og:description", content: "Заполните короткую форму — наш специалист перезвонит в течение 15 минут и подберёт подходящую обработку." },
      { property: "og:url", content: "https://deztaza-kyrgyzstan.lovable.app/booking" },
    ],
    links: [{ rel: "canonical", href: "https://deztaza-kyrgyzstan.lovable.app/booking" }],
  }),
  component: Booking,
});

function Booking() {
  const { tr } = useLang();
  return (
    <>
      <PageHero eyebrow="Заявка" title={tr("book.title")} lead={tr("book.lead")} />
      <section className="py-16">
        <div className="container-x grid lg:grid-cols-[1.4fr_1fr] gap-10">
          <BookingForm />
          <aside className="space-y-5">
            <div className="card-surface bg-navy text-white p-7">
              <ShieldCheck className="w-9 h-9 text-brand" />
              <h3 className="mt-4 text-xl font-bold">Что вы получите</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-brand mt-0.5 shrink-0"/>Звонок специалиста в течение 15 минут</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-brand mt-0.5 shrink-0"/>Расчёт стоимости без скрытых платежей</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-brand mt-0.5 shrink-0"/>Подбор препарата под ваш объект</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-brand mt-0.5 shrink-0"/>Письменная гарантия</li>
              </ul>
            </div>
            <div className="card-surface bg-white p-7">
              <Clock className="w-8 h-8 text-brand" />
              <h3 className="mt-3 font-bold">Работаем 24/7</h3>
              <p className="mt-1 text-sm text-muted-foreground">Принимаем заявки круглосуточно. Срочный выезд возможен в течение часа.</p>
              <a href="tel:+996705000088" className="btn-outline mt-5 w-full !py-2.5 text-sm">
                <Phone className="w-4 h-4" /> +996 705 00 00 88
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
