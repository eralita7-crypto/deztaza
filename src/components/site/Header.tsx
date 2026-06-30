import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logoAsset from "@/assets/logo-official.png.asset.json";
import { useLang } from "@/lib/i18n";
const logo = logoAsset.url;

const NAV = [
  { to: "/", key: "nav.home" as const },
  { to: "/services", key: "nav.services" as const },
  { to: "/about", key: "nav.about" as const },
  { to: "/licenses", key: "nav.licenses" as const },
  { to: "/products", key: "nav.products" as const },
  { to: "/booking", key: "nav.booking" as const },
  { to: "/contacts", key: "nav.contacts" as const },
];

export function Header() {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-border">
      <div className="container-x flex items-center justify-between h-16 sm:h-20 gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <img src={logo} alt="DEZ TAZA" className="h-10 sm:h-12 w-auto" width={48} height={48} />
          <span className="sr-only">DEZ TAZA</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 text-sm font-semibold text-foreground/80 rounded-md hover:text-foreground hover:bg-muted transition"
              activeProps={{ className: "px-3 py-2 text-sm font-semibold rounded-md text-brand bg-accent" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {tr(n.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href="tel:+996705000088" className="hidden md:inline-flex btn-primary !py-2 !px-4 text-sm">
            <Phone className="w-4 h-4" /> +996 705 00 00 88
          </a>
          <button
            className="lg:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav className="container-x py-4 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="px-3 py-3 text-base font-semibold rounded-md hover:bg-muted"
                activeProps={{ className: "px-3 py-3 text-base font-semibold rounded-md text-brand bg-accent" }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {tr(n.key)}
              </Link>
            ))}
            <a href="tel:+996705000088" className="btn-primary mt-3 mx-3">
              <Phone className="w-4 h-4" /> +996 705 00 00 88
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
