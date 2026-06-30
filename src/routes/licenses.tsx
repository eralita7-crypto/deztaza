import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { PageHero } from "@/components/site/PageHero";
import { LicensesSection } from "@/components/site/LicensesSection";

export const Route = createFileRoute("/licenses")({
  head: () => ({
    meta: [
      { title: "Лицензии и документы — DEZ TAZA" },
      { name: "description", content: "Официальные лицензии и регистрационные документы DEZ TAZA. ОсОО «Фирдаус АБМ». Работаем по законодательству Кыргызской Республики." },
      { property: "og:title", content: "Лицензии и документы — DEZ TAZA" },
      { property: "og:description", content: "Официальные документы и лицензии DEZ TAZA." },
      { property: "og:url", content: "https://deztaza-kyrgyzstan.lovable.app/licenses" },
    ],
    links: [{ rel: "canonical", href: "https://deztaza-kyrgyzstan.lovable.app/licenses" }],
  }),
  component: LicensesPage,
});

function LicensesPage() {
  const { tr } = useLang();
  return (
    <>
      <PageHero eyebrow={tr("nav.licenses")} title={tr("nav.licenses")} lead="Официальные документы и регистрационные свидетельства." />
      <LicensesSection />
    </>
  );
}
