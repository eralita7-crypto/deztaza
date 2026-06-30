import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LangProvider } from "@/lib/i18n";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Страница не найдена</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Запрошенная страница не существует или была перемещена.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">На главную</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">Что-то пошло не так</h1>
        <p className="mt-2 text-sm text-muted-foreground">Попробуйте обновить страницу.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-primary"
          >Повторить</button>
          <a href="/" className="btn-outline">На главную</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DEZ TAZA — Санитарная обработка в Кыргызстане" },
      { name: "description", content: "Лицензированная служба санитарной обработки в Кыргызстане. Дезинсекция, дератизация, дезодорация. Сертифицированные препараты, гарантия, 24/7." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "DEZ TAZA" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "DEZ TAZA — Санитарная обработка в Кыргызстане" },
      { name: "twitter:title", content: "DEZ TAZA — Санитарная обработка в Кыргызстане" },
      { property: "og:description", content: "Лицензированная служба санитарной обработки в Кыргызстане. Дезинсекция, дератизация, дезодорация. Сертифицированные препараты, гарантия, 24/7." },
      { name: "twitter:description", content: "Лицензированная служба санитарной обработки в Кыргызстане. Дезинсекция, дератизация, дезодорация. Сертифицированные препараты, гарантия, 24/7." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8d2cd36c-7bd0-43f7-8ea9-14169a80d466/id-preview-9cd95309--635ca611-d6a7-47f9-9e19-adab3a5b209f.lovable.app-1781432642065.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/8d2cd36c-7bd0-43f7-8ea9-14169a80d466/id-preview-9cd95309--635ca611-d6a7-47f9-9e19-adab3a5b209f.lovable.app-1781432642065.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "DEZ TAZA",
          url: "https://deztaza-kyrgyzstan.lovable.app",
          telephone: "+996705000088",
          email: "deztaza@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "ул. Кожевенная, 74",
            addressLocality: "Бишкек",
            addressCountry: "KG",
          },
          areaServed: "KG",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "DEZ TAZA",
          url: "https://deztaza-kyrgyzstan.lovable.app",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LangProvider>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
        </div>
        <Toaster />
      </LangProvider>
    </QueryClientProvider>
  );
}
