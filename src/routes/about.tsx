import { createFileRoute } from "@tanstack/react-router";
import { Building2, Clock, Users } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "О компании — DEZ TAZA" },
      { name: "description", content: "DEZ TAZA — лицензированная служба санитарной обработки в Кыргызстане. Более 3 лет опыта и 1000+ обработанных объектов: квартиры, офисы, рестораны, склады." },
      { property: "og:title", content: "О компании DEZ TAZA" },
      { property: "og:description", content: "Лицензированная служба санитарной обработки в Кыргызстане. Более 3 лет опыта и 1000+ успешно обработанных объектов." },
      { property: "og:url", content: "https://deztaza-kyrgyzstan.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://deztaza-kyrgyzstan.lovable.app/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="О компании" title="Кто мы" />

      <section className="py-16 sm:py-20">
        <div className="container-x max-w-3xl mx-auto">
          <div className="space-y-5 text-foreground/85 leading-relaxed">
            <p>
              DEZ TAZA — профессиональная санитарная служба, специализирующаяся на дезинсекции, дератизации, дезодорации и комплексной защите объектов от вредителей.
            </p>
            <p>
              Мы обслуживаем квартиры, частные дома, офисы, рестораны, гостиницы, склады и производственные помещения, обеспечивая безопасность, чистоту и комфорт для наших клиентов.
            </p>
            <p>
              Наша компания использует современные сертифицированные препараты и профессиональное оборудование, что позволяет эффективно решать задачи любой сложности.
            </p>
            <p>
              Мы стремимся к долгосрочному сотрудничеству, основанному на доверии, качестве услуг и гарантированном результате.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted/40">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-3">
            <StatCard
              icon={Clock}
              title="Более 3 лет успешной работы"
              body="За это время компания зарекомендовала себя как надежный партнер в сфере санитарной обработки."
            />
            <StatCard
              icon={Building2}
              title="Более 1000 обработанных объектов"
              body="Мы успешно выполнили работы на различных объектах:"
              list={[
                "квартиры",
                "частные дома",
                "офисы",
                "рестораны",
                "гостиницы",
                "склады",
                "производственные помещения",
              ]}
            />
            <StatCard
              icon={Users}
              title="Сотни довольных клиентов"
              body="Наши клиенты доверяют нам защиту своих домов и бизнеса, а также выбирают фирменное средство «Убийца Тараканов»."
            />
          </div>
        </div>
      </section>
    </>
  );
}

function StatCard({
  icon: Icon,
  title,
  body,
  list,
}: {
  icon: React.ElementType;
  title: string;
  body: string;
  list?: string[];
}) {
  return (
    <div className="card-surface bg-white p-8">
      <div className="w-10 h-10 rounded-lg bg-accent grid place-items-center text-brand">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="mt-5 text-lg font-bold tracking-tight">{title}</h3>
      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
      {list && (
        <ul className="mt-4 space-y-1.5">
          {list.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
