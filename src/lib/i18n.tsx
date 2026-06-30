import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "ru" | "en";

type Dict = Record<string, { ru: string; en: string }>;

export const t: Dict = {
  "nav.home": { ru: "Главная", en: "Home" },
  "nav.services": { ru: "Услуги", en: "Services" },
  "nav.about": { ru: "О компании", en: "About" },
  "nav.licenses": { ru: "Лицензии и документы", en: "Licenses & Documents" },
  "nav.products": { ru: "Фирменное средство", en: "Signature product" },
  "nav.booking": { ru: "Оставить заявку", en: "Request" },
  "nav.contacts": { ru: "Контакты", en: "Contacts" },

  "cta.book": { ru: "Забронировать обработку", en: "Book a treatment" },
  "cta.consult": { ru: "Получить консультацию", en: "Get a consultation" },
  "cta.call": { ru: "Позвонить", en: "Call us" },

  "hero.subtitle": {
    ru: "Профессиональная служба борьбы с вредителями в Кыргызстане",
    en: "Professional pest control service in Kyrgyzstan",
  },
  "hero.text": {
    ru: "Безопасная обработка. Гарантированный результат.",
    en: "Safe treatment. Guaranteed results.",
  },

  "adv.title": { ru: "Почему выбирают DEZ TAZA", en: "Why choose DEZ TAZA" },
  "adv.exp": { ru: "Более 3 лет опыта", en: "Over 3 years of experience" },
  "adv.obj": { ru: "Более 1000 обработанных объектов", en: "1000+ treated facilities" },
  "adv.cert": { ru: "Сертифицированные препараты", en: "Certified chemicals" },
  "adv.equip": { ru: "Профессиональное оборудование", en: "Professional equipment" },
  "adv.always": { ru: "Работаем 24/7", en: "Available 24/7" },

  "svc.title": { ru: "Наши услуги", en: "Our services" },
  "svc.lead": {
    ru: "Полный спектр санитарных услуг для бизнеса и частных лиц.",
    en: "Full spectrum of sanitation services for business and private clients.",
  },
  "svc.disin": { ru: "Дезинсекция", en: "Disinsection" },
  "svc.disin.desc": {
    ru: "Уничтожение тараканов, клопов, муравьёв, блох, ос и других насекомых.",
    en: "Elimination of cockroaches, bedbugs, ants, fleas, wasps and other insects.",
  },
  "svc.derat": { ru: "Дератизация", en: "Deratization" },
  "svc.derat.desc": {
    ru: "Борьба с грызунами: крысы, мыши. Безопасные методы и защита от повторного появления.",
    en: "Rodent control: rats, mice. Safe methods and prevention of re-infestation.",
  },
  "svc.deod": { ru: "Дезодорация", en: "Deodorization" },
  "svc.deod.desc": {
    ru: "Устранение неприятных запахов в помещениях, автомобилях и на производстве.",
    en: "Removal of unpleasant odors in premises, vehicles and industrial facilities.",
  },
  "svc.prod": { ru: "Профессиональное средство от тараканов", en: "Professional cockroach product" },
  "svc.prod.desc": {
    ru: "Эффективное средство для самостоятельной борьбы с тараканами с доставкой по Кыргызстану.",
    en: "Effective product for DIY cockroach control with delivery across Kyrgyzstan.",
  },

  "about.title": { ru: "О компании DEZ TAZA", en: "About DEZ TAZA" },
  "about.lead": {
    ru: "Лицензированная служба санитарной обработки в Кыргызстане",
    en: "Licensed sanitation service in Kyrgyzstan",
  },
  "about.p1": {
    ru: "DEZ TAZA — это команда профессионалов с многолетним опытом в сфере дезинфекции, дезинсекции и дератизации. Мы помогаем бизнесу и жителям Бишкека и регионов содержать помещения в безопасности от вредителей и инфекций.",
    en: "DEZ TAZA is a team of professionals with years of experience in disinfection, disinsection and deratization. We help businesses and residents of Bishkek and the regions keep their premises safe from pests and infections.",
  },
  "about.p2": {
    ru: "Мы используем только сертифицированные препараты, разрешённые санитарными службами Кыргызстана, и профессиональное оборудование европейского производства. Все обработки проводятся согласно международным стандартам безопасности.",
    en: "We use only certified products approved by the sanitary services of Kyrgyzstan, and professional European-made equipment. All treatments comply with international safety standards.",
  },
  "about.values": { ru: "Наши принципы", en: "Our principles" },
  "about.val1.t": { ru: "Безопасность", en: "Safety" },
  "about.val1.d": { ru: "Препараты безопасны для людей и животных при соблюдении инструкций.", en: "Products are safe for people and animals when used as directed." },
  "about.val2.t": { ru: "Гарантия результата", en: "Guaranteed result" },
  "about.val2.d": { ru: "Письменная гарантия на каждую обработку.", en: "Written warranty for every treatment." },
  "about.val3.t": { ru: "Конфиденциальность", en: "Confidentiality" },
  "about.val3.d": { ru: "Работаем дискретно. Без опознавательных знаков на транспорте.", en: "We work discreetly. No markings on our vehicles." },

  "prod.title": { ru: "Профессиональное средство от тараканов", en: "Professional cockroach product" },
  "prod.lead": {
    ru: "Эффективное средство для самостоятельной борьбы с тараканами с доставкой по Кыргызстану.",
    en: "Effective DIY cockroach product with delivery across Kyrgyzstan.",
  },
  "prod.order": { ru: "Заказать препарат", en: "Order" },

  "book.title": { ru: "Оставить заявку", en: "Request" },
  "book.lead": {
    ru: "Оставьте заявку — мы свяжемся с вами в течение 15 минут и подберём оптимальное решение.",
    en: "Submit a request — we'll contact you within 15 minutes and find the best solution.",
  },
  "book.name": { ru: "Имя", en: "Name" },
  "book.phone": { ru: "Телефон", en: "Phone" },
  "book.city": { ru: "Город", en: "City" },
  "book.pest": { ru: "Вид вредителя", en: "Pest type" },
  "book.premise": { ru: "Тип помещения", en: "Premise type" },
  "book.area": { ru: "Площадь, м²", en: "Area, m²" },
  "book.comment": { ru: "Комментарий", en: "Comment" },
  "book.submit": { ru: "Отправить заявку", en: "Submit request" },
  "book.sent": { ru: "Спасибо! Ваша заявка успешно отправлена. Наш специалист свяжется с вами в ближайшее время.", en: "Thank you! Your request has been sent successfully. Our specialist will contact you shortly." },

  "contact.title": { ru: "Контакты", en: "Contacts" },
  "contact.lead": { ru: "Работаем круглосуточно. Звоните в любое время.", en: "We work 24/7. Call us anytime." },
  "contact.phone": { ru: "Телефон", en: "Phone" },
  "contact.email": { ru: "Эл. почта", en: "Email" },
  "contact.addr": { ru: "Адрес", en: "Address" },
  "contact.addr.v": { ru: "Бишкек, ул. Кожевенная, 74", en: "Bishkek, Kozhevennaya St. 74" },
  "contact.hours": { ru: "Часы работы", en: "Hours" },
  "contact.hours.v": { ru: "24 часа · 7 дней в неделю", en: "24 hours · 7 days a week" },

  "footer.tag": {
    ru: "Лицензированная служба санитарной обработки в Кыргызстане.",
    en: "Licensed sanitation service in Kyrgyzstan.",
  },
  "footer.rights": { ru: "Все права защищены.", en: "All rights reserved." },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (k: keyof typeof t) => string };
const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ru");
  const tr = (k: keyof typeof t) => t[k]?.[lang] ?? String(k);
  return <LangCtx.Provider value={{ lang, setLang, tr }}>{children}</LangCtx.Provider>;
}

export function useLang() {
  const ctx = useContext(LangCtx);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
