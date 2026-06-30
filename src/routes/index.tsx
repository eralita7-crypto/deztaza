import { createFileRoute, Link } from "@tanstack/react-router";
import { Bug, Rat, Wind, FlaskConical, ShieldCheck, Clock, Award, Briefcase, Sparkles, ArrowRight, CheckCircle2, Phone, MessageCircle, BadgeCheck, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg.asset.json";
import productVideo from "@/assets/product-killer.mp4.asset.json";
import video1 from "@/assets/treatment-1.mp4.asset.json";
import { useLang } from "@/lib/i18n";
import { BookingForm } from "@/components/site/BookingForm";

const WHATSAPP_URL = "https://wa.me/996705000088";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DEZ TAZA — Дезинсекция, дератизация, дезодорация" },
      { name: "description", content: "Профессиональная обработка от тараканов, клопов, грызунов и запахов в Бишкеке и регионах. Сертифицированные препараты, гарантия, выезд 24/7." },
      { property: "og:title", content: "DEZ TAZA — Дезинсекция, дератизация, дезодорация" },
      { property: "og:description", content: "Обработка квартир, офисов, ресторанов и складов в Кыргызстане. Безопасные средства, гарантия результата, круглосуточный выезд." },
      { property: "og:url", content: "https://deztaza-kyrgyzstan.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://deztaza-kyrgyzstan.lovable.app/" }],
  }),
  component: Home,
});

function Home() {
  const { tr } = useLang();

  const advantages = [
    { icon: BadgeCheck, title: "Лицензированная компания", desc: "Официально зарегистрированная компания, работающая в соответствии с требованиями Кыргызской Республики." },
    { icon: Award, title: "Более 3 лет опыта", desc: "Накопленная экспертиза в обработке объектов разного типа." },
    { icon: Briefcase, title: "Более 1000 обработанных объектов", desc: "Квартиры, офисы, рестораны, склады и производства." },
    { icon: ShieldCheck, title: "Сертифицированные препараты", desc: "Только средства, разрешённые санитарными службами КР." },
    { icon: Sparkles, title: "Профессиональное оборудование", desc: "Современные генераторы холодного и горячего тумана." },
    { icon: Clock, title: "Работаем 24/7", desc: "Дежурная бригада выезжает в любое время суток." },
  ];

  const services = [
    { icon: Bug, t: "svc.disin" as const, d: "svc.disin.desc" as const },
    { icon: Rat, t: "svc.derat" as const, d: "svc.derat.desc" as const },
    { icon: Wind, t: "svc.deod" as const, d: "svc.deod.desc" as const },
    { icon: FlaskConical, t: "svc.prod" as const, d: "svc.prod.desc" as const },
  ];

  const cities = ["Бишкек", "Ош", "Токмок", "Кант", "Кара-Балта", "Ноокат", "Кызыл-Кия"];
  const videos = [video1.url];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0">
          <img src={heroBg.url} alt="Специалист DEZ TAZA проводит обработку" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/50" />
        </div>
        <div className="container-x relative py-20 md:py-28 lg:py-36 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/15 border border-brand/30 text-brand text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" /> Лицензированная служба · Кыргызстан
            </span>
            <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05]">
              DEZ <span className="text-brand">TAZA</span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold mt-3 text-white/90"> — Профессиональная служба борьбы с вредителями в Кыргызстане</span>
            </h1>
            <p className="mt-5 text-xl sm:text-2xl text-white/90 max-w-2xl font-medium">{tr("hero.subtitle")}</p>
            <p className="mt-3 text-base sm:text-lg text-white/70 max-w-2xl">{tr("hero.text")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#booking-form" className="btn-primary">
                {tr("cta.book")} <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#25D366] text-white font-bold shadow-lg hover:bg-[#1ebe57] transition"
              >
                <MessageCircle className="w-5 h-5" /> Написать в WhatsApp
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <Stat n="1000+" l="объектов" />
              <Stat n="3+" l="года опыта" />
              <Stat n="24/7" l="поддержка" />
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Преимущества</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">{tr("adv.title")}</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((a) => (
              <div key={a.title} className="card-surface p-6">
                <div className="w-11 h-11 rounded-lg bg-accent grid place-items-center text-brand">
                  <a.icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-bold text-foreground leading-snug">{a.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-muted/40">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Услуги</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">{tr("svc.title")}</h2>
            <p className="mt-3 text-muted-foreground">{tr("svc.lead")}</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.t} className="card-surface p-7 bg-white flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-navy grid place-items-center text-white">
                  <s.icon className="w-6 h-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold">{tr(s.t)}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{tr(s.d)}</p>
                <Link to={s.t === "svc.prod" ? "/products" : "/services"} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:gap-2.5 transition-all">
                  Подробнее <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TREATMENT VIDEOS */}
      <section className="py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Процесс</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">Как проходит обработка</h2>
            <p className="mt-3 text-muted-foreground">
              Наши специалисты используют профессиональное оборудование, современные технологии обработки и сертифицированные препараты для эффективного уничтожения вредителей.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((src) => (
              <div key={src} className="relative rounded-2xl overflow-hidden bg-navy aspect-[9/16] shadow-lg ring-1 ring-black/5 max-w-sm">
                <video src={src} className="w-full h-full object-cover" controls playsInline muted preload="metadata" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCT */}
      <section className="py-20 bg-muted/40">
        <div className="container-x">
          <div className="max-w-2xl mx-auto text-center">
            <span className="eyebrow">Фирменное средство</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold leading-tight">
              «Профессиональное средство от тараканов» <span className="text-brand">от DEZ TAZA</span>
            </h2>
          </div>
          <div className="mt-8 max-w-sm mx-auto relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-brand/15 to-navy/10 rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl overflow-hidden shadow-xl ring-1 ring-black/5 bg-navy aspect-[9/16]">
              <video src={productVideo.url} className="w-full h-full object-cover" controls playsInline muted preload="metadata" />
            </div>
          </div>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto text-center">
            Профессиональное средство для самостоятельной борьбы с тараканами. Подходит для квартир, домов, офисов, кафе, ресторанов и складских помещений.
          </p>
          <ul className="mt-6 space-y-2.5 max-w-md mx-auto">
            {["Высокая эффективность", "Простое применение", "Консультация по использованию", "Доставка по Кыргызстану"].map((x) => (
              <li key={x} className="flex items-center gap-2.5 text-sm">
                <CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> {x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Заказать препарат <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">География</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">Где мы работаем</h2>
            <p className="mt-3 text-muted-foreground">
              Оказываем услуги по обработке помещений и борьбе с вредителями в следующих городах. Доставка препарата осуществляется по всей территории Кыргызстана.
            </p>
          </div>
          <div className="mt-10 grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {cities.map((c) => (
              <div key={c} className="card-surface bg-white p-5 flex items-center gap-3 hover:border-brand/40 transition">
                <div className="w-10 h-10 rounded-lg bg-accent grid place-items-center text-brand shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="font-semibold text-foreground">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 bg-muted/40">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="eyebrow">Как мы работаем</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">Прозрачный процесс — от заявки до результата</h2>
            <ul className="mt-8 space-y-5">
              {[
                ["Заявка", "Принимаем заявку онлайн или по телефону, бесплатно консультируем."],
                ["Выезд и осмотр", "Специалист определяет тип вредителя и площадь обработки."],
                ["Обработка", "Применяем сертифицированные препараты профессиональным оборудованием."],
                ["Гарантия", "Выдаём гарантию и план профилактики повторного появления."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand text-white font-bold grid place-items-center shrink-0">{i + 1}</div>
                  <div>
                    <h4 className="font-bold">{t}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-navy text-white rounded-2xl p-8 sm:p-10 lg:p-12">
            <ShieldCheck className="w-10 h-10 text-brand" />
            <h3 className="mt-5 text-2xl font-bold leading-snug">Гарантия безопасности и результата</h3>
            <p className="mt-3 text-white/75 leading-relaxed">
              Используем только препараты, разрешённые Минздравом КР. Безопасно для людей и домашних животных при соблюдении инструкций специалиста.
            </p>
            <ul className="mt-6 space-y-2.5">
              {["Сертификаты на каждый препарат", "Договор и письменная гарантия", "Дискретные униформа и транспорт", "Поддержка после обработки"].map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-sm text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> {x}
                </li>
              ))}
            </ul>
            <a href="#booking-form" className="btn-primary mt-8">
              {tr("cta.book")} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <BookingFormSection />

      {/* CONTACTS CTA */}
      <section className="pb-20 pt-4">
        <div className="container-x">
          <div className="rounded-2xl bg-gradient-to-r from-brand to-emerald-600 p-10 sm:p-14 text-white grid md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold">Нужна срочная обработка?</h3>
              <p className="mt-2 text-white/90">Дежурная бригада DEZ TAZA выезжает 24/7 по Бишкеку и регионам.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="tel:+996705000088" className="inline-flex items-center justify-center gap-2 bg-white text-navy font-bold px-6 py-3.5 rounded-lg hover:bg-white/90 transition">
                <Phone className="w-5 h-5" /> +996 705 00 00 88
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-6 py-3.5 rounded-lg hover:bg-[#1ebe57] transition">
                <MessageCircle className="w-5 h-5" /> Написать в WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl hover:scale-105 transition"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="text-3xl font-extrabold text-brand">{n}</div>
      <div className="text-xs text-white/60 uppercase tracking-wider mt-1">{l}</div>
    </div>
  );
}

function BookingFormSection() {
  return (
    <section id="booking-form" className="py-20">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <span className="eyebrow">Заявка</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold leading-tight">Оставить заявку</h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Оставьте заявку, и наш специалист свяжется с вами для консультации и расчёта стоимости.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm">
              {["Бесплатная консультация", "Свяжемся с вами в ближайшее время", "Работаем 24/7"].map((x) => (
                <li key={x} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-brand shrink-0" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
