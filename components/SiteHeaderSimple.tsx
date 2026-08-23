"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Instagram, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

/*
  Упрощённая шапка для отдельных страниц (соглашение, политика, 404).
  Повторяет стилистику главной, но без скролл-шпиона и оверлея —
  на статичной странице им нечего отслеживать. Логотип и пункты ведут
  на секции главной через якорь "/#id".
*/
const LINKS = [
  { label: "Обо мне", href: "/#about" },
  { label: "Проводим", href: "/#services" },
  { label: "Галерея", href: "/#gallery" },
  { label: "Контакты", href: "/#contacts" },
];

export default function SiteHeaderSimple() {
  const { contacts } = siteConfig;
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-bg/85 backdrop-blur-md border-b border-line/70"
          : "bg-bg/70 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[1500px] px-5 sm:px-8 h-[74px] flex items-center justify-between">
        <Link href="/" className="display text-[1.15rem] tracking-tight text-ink">
          Вера&nbsp;Быстрова<span className="text-accent">.</span>
        </Link>

        <div className="hidden lg:flex items-center gap-9">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="ulink text-sm font-medium text-ink-soft hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 sm:gap-4 text-ink-soft">
          <a
            href={contacts.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:scale-110 transition-transform"
          >
            <Instagram size={19} strokeWidth={1.7} />
          </a>
          <a
            href={contacts.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:scale-110 transition-transform"
          >
            <MessageCircle size={19} strokeWidth={1.7} />
          </a>
          <Link href="/#contacts" className="hidden sm:inline-flex btn btn-primary !py-2.5 !px-5 !text-sm">
            Связаться
          </Link>
        </div>
      </nav>
    </header>
  );
}
