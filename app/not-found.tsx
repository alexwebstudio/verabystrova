import type { Metadata } from "next";
import Link from "next/link";
import { Home, MessageCircle } from "lucide-react";
import SiteHeaderSimple from "@/components/SiteHeaderSimple";
import Footer from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Страница не найдена",
  robots: { index: false, follow: true },
};

/*
  Страница 404 в стилистике сайта: тёплый фон, тот же дисплейный шрифт,
  жёлтый акцент, та же шапка и footer. Next.js для app/not-found.tsx
  автоматически отдаёт HTTP-статус 404.
*/
export default function NotFound() {
  const { contacts } = siteConfig;

  return (
    <>
      <SiteHeaderSimple />
      <main className="pt-[74px] bg-bg">
        <section className="min-h-[calc(100svh-74px)] flex items-center">
          <div className="mx-auto max-w-[1500px] w-full px-5 sm:px-8 py-20">
            <div className="max-w-[640px]">
              <span className="kicker text-muted">Ошибка 404</span>

              <p
                className="display text-[clamp(5rem,22vw,13rem)] leading-[0.9] mt-6 select-none"
                aria-hidden
              >
                4<span className="text-accent">0</span>4
              </p>

              <h1 className="display text-[clamp(1.6rem,4vw,2.6rem)] mt-6 leading-[1.15]">
                Такой страницы нет
              </h1>

              <p className="text-ink-soft mt-5 text-base sm:text-lg leading-relaxed max-w-[46ch]">
                Возможно, ссылка устарела или в адресе опечатка. Вернитесь на
                главную — там вся программа вечера, форматы и живые кадры с
                мероприятий.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
                <Link href="/" className="btn btn-primary justify-center">
                  <Home size={18} /> На главную
                </Link>
                <a
                  href={contacts.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost justify-center"
                >
                  <MessageCircle size={18} /> Написать в WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
