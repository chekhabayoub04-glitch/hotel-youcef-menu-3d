"use client";
import { asset } from "@/lib/asset";
import { LangToggle, useLang } from "../LangProvider";
import { ThemeToggle } from "../ThemeToggle";

/** Slim editorial top bar: emblem + wordmark, two quiet links, language and theme. */
export function Masthead() {
  const { t } = useLang();
  return (
    <header id="top" className="border-b border-hairline">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Hôtel Youcef">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("emblem.webp")} alt="" width={44} height={44} className="size-11 shrink-0" />
          <span className="min-w-0 leading-none">
            <span className="block truncate font-serif text-[22px] font-medium tracking-tight text-text">Hôtel Youcef</span>
            <span className="mt-1 block text-[10.5px] font-semibold uppercase tracking-[0.28em] text-muted">Khenchela · ★★★★</span>
          </span>
        </a>
        <nav aria-label="Navigation" className="flex shrink-0 items-center gap-1 sm:gap-2">
          <ul className="me-2 hidden items-center gap-6 text-[13px] font-medium uppercase tracking-[0.16em] md:flex">
            <li><a href="#menu" aria-current="page" className="text-text underline decoration-accent decoration-2 underline-offset-8">{t.nav.menu}</a></li>
            <li><a href="#contact" className="text-muted transition-colors hover:text-text">{t.nav.contact}</a></li>
          </ul>
          <LangToggle />
          <ThemeToggle labels={{ light: t.themeLight, dark: t.themeDark }} />
        </nav>
      </div>
    </header>
  );
}
