import { createFileRoute, Link } from "@tanstack/react-router";
import { Bug, Rat, Wind, FlaskConical, CheckCircle2, ArrowRight } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/996705000088";
const BOOKING_URL = "/booking";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Услуги санитарной обработки — DEZ TAZA" },
      { name: "description", content: "Дезинсекция, дератизация, дезодорация в Кыргызстане. Профессиональная обработка квартир, офисов, ресторанов и складов с гарантией результата." },
      { property: "og:title", content: "Услуги санитарной обработки — DEZ TAZA" },
      { property: "og:description", content: "Полный спектр санитарных услуг для бизнеса и частных лиц: дезинсекция, дератизация, дезодорация и продажа сертифицированных препаратов." },
      { property: "og:url", content: "https://deztaza-kyrgyzstan.lovable.app/services" },
    ],
    links: [{ rel: "canonical", href: "https://deztaza-kyrgyzstan.lovable.app/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Санитарная обработка помещений",
          provider: { "@type": "Organization", name: "DEZ TAZA", url: "https://deztaza-kyrgyzstan.lovable.app" },
          areaServed: "KG",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Услуги DEZ TAZA",
            itemListElement: [
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Дезинсекция" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Дератизация" } },
              { "@type": "Offer", itemOffered: { "@type": "Service", name: "Дезодорация" } },
            ],
          },
        }),
      },
    ],
  }),
  component: Services,
});

const SERVICES = [
  {
    icon: Bug, t: "svc.disin" as const, d: "svc.disin.desc" as const,
    bullets: ["Тараканы, клопы, муравьи", "Блохи, клещи", "Осы, шершни, мухи", "Холодный и горячий туман"],
  },
  {
    icon: Rat, t: "svc.derat" as const, d: "svc.derat.desc" as const,
    bullets: ["Крысы и мыши", "Установка контейнеров с приманкой", "Безопасно для детей и животных", "Профилактика повторного появления"],
  },
  {
    icon: Wind, t: "svc.deod" as const, d: "svc.deod.desc" as const,
    bullets: ["Устранение запахов гари, плесени", "Обработка автомобилей", "HVAC-системы и вентиляция", "Сухой туман"],
  },
  {
    icon: FlaskConical, t: "svc.prod" as const, d: "svc.prod.desc" as const,
    bullets: ["Сертифицированные средства", "Консультация по применению", "Доставка по Кыргызстану", "Опт и розница"],
  },
];

function Services() {
  const { tr } = useLang();
  return (
    <>
      <PageHero eyebrow="Услуги" title={tr("svc.title")} lead={tr("svc.lead")} />
      <section className="py-16">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          {SERVICES.map((s) => {
            const isProduct = s.t === "svc.prod";
            return (
            <article key={s.t} className="card-surface p-8 bg-white">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-navy grid place-items-center text-white shrink-0">
                  <s.icon className="w-7 h-7" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold">{tr(s.t)}</h2>
                  <p className="mt-2 text-muted-foreground">{tr(s.d)}</p>
                </div>
              </div>
              <ul className="mt-6 grid sm:grid-cols-2 gap-2.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-brand mt-0.5 shrink-0" /> {b}
                  </li>
                ))}
              </ul>
              <a href={isProduct ? WHATSAPP_URL : BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7 w-full sm:w-auto">
                {isProduct ? "Заказать препарат" : tr("cta.book")} <ArrowRight className="w-4 h-4" />
              </a>
            </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
