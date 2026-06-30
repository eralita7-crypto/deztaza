import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight, Truck, ShieldCheck, Sparkles } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import productVideo from "@/assets/product-killer.mp4.asset.json";

const WHATSAPP_URL = "https://wa.me/996705000088";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Профессиональное средство от тараканов — DEZ TAZA" },
      { name: "description", content: "Профессиональное средство от тараканов от DEZ TAZA. Эффективная самостоятельная борьба с тараканами. Доставка по Кыргызстану." },
      { property: "og:title", content: "Профессиональное средство от тараканов — DEZ TAZA" },
      { property: "og:description", content: "Профессиональное средство для самостоятельной борьбы с тараканами. Доставка по всему Кыргызстану." },
      { property: "og:url", content: "https://deztaza-kyrgyzstan.lovable.app/products" },
    ],
    links: [{ rel: "canonical", href: "https://deztaza-kyrgyzstan.lovable.app/products" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Профессиональное средство от тараканов",
          brand: { "@type": "Brand", name: "DEZ TAZA" },
          description: "Профессиональное средство для самостоятельной борьбы с тараканами. Подходит для квартир, домов, офисов, ресторанов и складских помещений.",
          category: "Инсектицид",
          areaServed: "KG",
        }),
      },
    ],
  }),
  component: Products,
});

function Products() {
  const { tr } = useLang();
  return (
    <>
      <PageHero eyebrow="Фирменное средство" title={tr("prod.title")} lead={tr("prod.lead")} />
      <section className="py-16">
        <div className="container-x max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center">«Профессиональное средство от тараканов» от DEZ TAZA</h2>

          <div className="mt-8 max-w-sm mx-auto relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-brand/15 to-navy/10 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-navy aspect-[9/16]">
              <video src={productVideo.url} className="w-full h-full object-cover" controls playsInline muted preload="metadata" />
            </div>
          </div>

          <p className="mt-8 text-lg text-muted-foreground leading-relaxed text-center">
            Профессиональное средство для самостоятельной борьбы с тараканами. Подходит для квартир, домов, офисов, кафе, ресторанов и складских помещений.
          </p>

          <ul className="mt-6 grid sm:grid-cols-2 gap-3 max-w-xl mx-auto">
            {[
              { icon: Sparkles, text: "Высокая эффективность" },
              { icon: CheckCircle2, text: "Простое применение" },
              { icon: ShieldCheck, text: "Консультация по использованию" },
              { icon: Truck, text: "Доставка по Кыргызстану" },
            ].map((b) => (
              <li key={b.text} className="flex items-center gap-2.5 text-sm">
                <b.icon className="w-5 h-5 text-brand shrink-0" /> {b.text}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex justify-center">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Заказать препарат <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
