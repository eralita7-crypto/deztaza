import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/contacts")({
  head: () => ({
    meta: [
      { title: "Контакты — DEZ TAZA" },
      { name: "description", content: "Свяжитесь с DEZ TAZA: +996 705 00 00 88, deztaza@gmail.com. Офис в Бишкеке, ул. Кожевенная, 74. Принимаем заявки круглосуточно." },
      { property: "og:title", content: "Контакты — DEZ TAZA" },
      { property: "og:description", content: "Телефон, email и адрес офиса DEZ TAZA в Бишкеке. Работаем круглосуточно по всему Кыргызстану." },
      { property: "og:url", content: "https://deztaza-kyrgyzstan.lovable.app/contacts" },
    ],
    links: [{ rel: "canonical", href: "https://deztaza-kyrgyzstan.lovable.app/contacts" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "DEZ TAZA",
          telephone: "+996705000088",
          email: "deztaza@gmail.com",
          url: "https://deztaza-kyrgyzstan.lovable.app",
          address: {
            "@type": "PostalAddress",
            streetAddress: "ул. Кожевенная, 74",
            addressLocality: "Бишкек",
            addressCountry: "KG",
          },
          openingHours: "Mo-Su 00:00-23:59",
          areaServed: "KG",
        }),
      },
    ],
  }),
  component: Contacts,
});

function Contacts() {
  const { tr } = useLang();
  const items = [
    { icon: Phone, label: tr("contact.phone"), value: "+996 705 00 00 88", href: "tel:+996705000088" },
    { icon: MessageCircle, label: "WhatsApp", value: "+996 705 00 00 88", href: "https://wa.me/996705000088" },
    { icon: Mail, label: tr("contact.email"), value: "deztaza@gmail.com", href: "mailto:deztaza@gmail.com" },
    { icon: MapPin, label: tr("contact.addr"), value: tr("contact.addr.v") },
    { icon: Clock, label: tr("contact.hours"), value: tr("contact.hours.v") },
  ];
  return (
    <>
      <PageHero eyebrow={tr("nav.contacts")} title={tr("contact.title")} lead={tr("contact.lead")} />
      <section className="py-16">
        <div className="container-x grid lg:grid-cols-2 gap-10">
          <div className="grid sm:grid-cols-2 gap-5">
            {items.map((i) => (
              <a
                key={i.label}
                href={i.href ?? "#"}
                className="card-surface bg-white p-6 block"
              >
                <div className="w-11 h-11 rounded-lg bg-accent grid place-items-center text-brand">
                  <i.icon className="w-5 h-5" />
                </div>
                <div className="mt-4 text-xs uppercase tracking-wider text-muted-foreground font-semibold">{i.label}</div>
                <div className="mt-1 font-bold text-foreground break-words">{i.value}</div>
              </a>
            ))}
          </div>
          <div className="rounded-2xl overflow-hidden border border-border shadow-[var(--shadow-card)] min-h-[360px]">
            <iframe
              title="DEZ TAZA на карте"
              src="https://www.openstreetmap.org/export/embed.html?bbox=74.55%2C42.83%2C74.65%2C42.90&layer=mapnik&marker=42.8746%2C74.5698"
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
