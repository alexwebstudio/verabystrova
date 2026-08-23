import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource-variable/comfortaa";
import "./globals.css";
import SmoothScroll from "@/providers/SmoothScroll";
import ModalProvider from "@/providers/ModalProvider";
import JsonLd from "@/components/JsonLd";
import { siteConfig } from "@/config/site";

const { url, host } = siteConfig;

const TITLE = "Вера Быстрова — ведущая мероприятий в Караганде";
const DESCRIPTION =
  "Вера Быстрова — ведущая мероприятий в Караганде: свадьбы, юбилеи, корпоративы, дни рождения и выпускные под авторскую программу. 15 лет опыта, выезд по региону — Темиртау, Шахтинск, Абай, Сарань, а также Астана и Алматы.";

export const metadata: Metadata = {
  /*
    metadataBase обязателен: от него считаются canonical и абсолютные
    адреса картинок Open Graph. Раньше здесь стоял домен веб-студии —
    из-за этого превью ссылки в мессенджерах вело не на тот сайт.
  */
  metadataBase: new URL(url),

  title: {
    default: TITLE,
    template: `%s — ${host.name}`,
  },
  description: DESCRIPTION,

  keywords: [
    "ведущая мероприятий",
    "ведущая мероприятий Караганда",
    "ведущая Караганда",
    "ведущая на свадьбу Караганда",
    "ведущая на юбилей Караганда",
    "ведущая на день рождения Караганда",
    "ведущая на корпоратив",
    "ведущая на свадьбу",
    "ведущая на юбилей",
    "ведущая на день рождения",
    "ведущая праздников",
    "ведущая мероприятий Темиртау",
    "ведущая мероприятий Шахтинск",
    "ведущая мероприятий Абай",
    "ведущая мероприятий Сарань",
    "ведущая мероприятий Шахан",
    "ведущая мероприятий Астана",
    "ведущая мероприятий Алматы",
    "Вера Быстрова ведущая",
  ],

  authors: [{ name: host.name }],
  creator: host.name,
  publisher: host.agency,
  applicationName: host.name,

  alternates: { canonical: "/" },

  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: host.agency,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${host.name} — ведущая и режиссёр мероприятий в ${host.city}`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Организация мероприятий",
  formatDetection: { telephone: true, address: true },
  other: { "geo.region": "KZ-KAR", "geo.placename": host.city },
};

export const viewport: Viewport = {
  themeColor: "#f4f0e8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <link
          rel="preload"
          href="/fonts/display.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {/* Плеер YouTube подключается только по клику — прогреваем соединение заранее */}
        <link rel="preconnect" href="https://www.youtube-nocookie.com" />
        <link rel="dns-prefetch" href="https://i.ytimg.com" />
        <JsonLd />
      </head>
      <body>
        {/* Yandex.Metrika counter — код предоставлен заказчиком, не изменять */}
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=111860598', 'ym');

    ym(111860598, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
          `}
        </Script>
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/111860598"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>
        {/* /Yandex.Metrika counter */}

        <SmoothScroll>
          <ModalProvider>{children}</ModalProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
