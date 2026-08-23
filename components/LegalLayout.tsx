import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SiteHeaderSimple from "@/components/SiteHeaderSimple";
import Footer from "@/components/Footer";

/*
  Обёртка для текстовых юридических страниц (соглашение, политика).
  Использует ту же шапку, тот же footer, те же шрифты и цвета сайта —
  отдельной визуальной концепции не создаётся.
*/
export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeaderSimple />
      <main className="pt-[74px] bg-bg min-h-screen">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8 py-16 sm:py-24">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors mb-8"
          >
            <ArrowLeft size={16} /> На главную
          </Link>

          <h1 className="display text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.15]">
            {title}
          </h1>
          {updated && (
            <p className="text-muted text-sm mt-4">{updated}</p>
          )}

          <div className="legal-body mt-10 sm:mt-12">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
