import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import logoAsset from "@/assets/logo-official.png.asset.json";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { tr } = useLang();
  return (
    <footer className="bg-navy text-white mt-24">
      <div className="container-x py-14 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <img src={logoAsset.url} alt="DEZ TAZA" className="h-14 w-auto bg-white rounded-lg p-1.5" />
          <p className="mt-4 text-white/70 max-w-md text-sm leading-relaxed">{tr("footer.tag")}</p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white/90">{tr("nav.services")}</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link to="/services" className="hover:text-brand">{tr("svc.disin")}</Link></li>
            <li><Link to="/services" className="hover:text-brand">{tr("svc.derat")}</Link></li>
            <li><Link to="/services" className="hover:text-brand">{tr("svc.deod")}</Link></li>
            <li><Link to="/products" className="hover:text-brand">{tr("svc.prod")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white/90">{tr("nav.about")}</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link to="/about" className="hover:text-brand">{tr("nav.about")}</Link></li>
            <li><Link to="/licenses" className="hover:text-brand">{tr("nav.licenses")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white/90">{tr("nav.contacts")}</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2"><Phone className="w-4 h-4 mt-0.5 text-brand shrink-0" /><a href="tel:+996705000088">+996 705 00 00 88</a></li>
            <li className="flex items-start gap-2"><Mail className="w-4 h-4 mt-0.5 text-brand shrink-0" /><a href="mailto:deztaza@gmail.com">deztaza@gmail.com</a></li>
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-brand shrink-0" /><span>{tr("contact.addr.v")}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-5 text-xs text-white/50 flex flex-wrap gap-2 justify-between">
          <span>© {new Date().getFullYear()} DEZ TAZA. {tr("footer.rights")}</span>
          <span>Бишкек · Кыргызстан</span>
        </div>
      </div>
    </footer>
  );
}
