import { ShieldCheck, FileCheck2, BadgeCheck, Scale, Check, ExternalLink, FileText } from "lucide-react";
import licenseRegistration from "@/assets/license-registration.jpeg.asset.json";
import licenseVeterinary from "@/assets/license-veterinary.jpeg.asset.json";

const DOCUMENTS = [
  {
    url: licenseRegistration.url,
    title: "Свидетельство о регистрации ОсОО «Фирдаус АБМ»",
    description:
      "Официальное свидетельство о государственной регистрации юридического лица, выданное Министерством юстиции Кыргызской Республики.",
  },
  {
    url: licenseVeterinary.url,
    title: "Регистрация в реестре ветеринарной службы КР",
    description:
      "Подтверждение регистрации в Реестре производственных объектов Ветеринарной службы при Министерстве водных ресурсов, сельского хозяйства и перерабатывающей промышленности КР.",
  },
];

const BADGES = [
  { icon: BadgeCheck, text: "Официальная регистрация" },
  { icon: FileCheck2, text: "Подтвержденная деятельность" },
  { icon: ShieldCheck, text: "Сертифицированные препараты" },
  { icon: Check, text: "Работаем официально" },
  { icon: Scale, text: "Соответствие требованиям законодательства КР" },
];

export function LicensesSection() {
  return (
    <section className="py-16 sm:py-20 bg-muted/40 border-y border-border">
      <div className="container-x">
        <div className="max-w-3xl">
          <span className="eyebrow">Документы</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold leading-tight">Лицензии и документы</h2>
          <div className="mt-5 space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            <p>
              DEZ TAZA осуществляет деятельность на основании официальных регистрационных документов Кыргызской Республики.
            </p>
            <p>
              Компания зарегистрирована как ОсОО «Фирдаус АБМ» и осуществляет деятельность по санитарной обработке помещений,
              уничтожению вредителей и реализации специализированных препаратов.
            </p>
            <p>
              Мы используем сертифицированные препараты и работаем в соответствии с требованиями законодательства Кыргызской Республики.
            </p>
          </div>

          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {BADGES.map((b) => (
              <li
                key={b.text}
                className="flex items-start gap-3 bg-white border border-border rounded-xl px-4 py-3 shadow-[var(--shadow-card)]"
              >
                <span className="w-9 h-9 rounded-lg bg-accent grid place-items-center text-brand shrink-0">
                  <b.icon className="w-5 h-5" />
                </span>
                <span className="font-semibold text-foreground leading-snug pt-1.5">{b.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Документы</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {DOCUMENTS.map((doc) => (
              <article
                key={doc.url}
                className="card-surface bg-white p-6 flex flex-col"
              >
                <div className="flex items-start gap-4">
                  <span className="w-12 h-12 rounded-xl bg-accent grid place-items-center text-brand shrink-0">
                    <FileText className="w-6 h-6" />
                  </span>
                  <h4 className="font-bold text-foreground leading-snug pt-1">{doc.title}</h4>
                </div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                  {doc.description}
                </p>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 self-start"
                >
                  Просмотреть документ <ExternalLink className="w-4 h-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
