"use client";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { categoryName } from "@/lib/i18n";
import type { Menu } from "@/lib/types";
import { useLang } from "../LangProvider";
import { DishItem } from "./DishItem";

const pad = (n: number) => String(n).padStart(2, "0");

/** "Carte Éditoriale": masthead title, sticky chapter index, numbered chapters of 3D dishes. */
export function EditorialMenu({ initial }: { initial: Menu }) {
  const { lang, t } = useLang();
  const [menu, setMenu] = useState(initial);
  const [active, setActive] = useState(initial.categories[0]?.id ?? "");
  const tabs = useRef<HTMLDivElement>(null);

  // Live menu.json (edited from /admin) replaces the build-time copy.
  useEffect(() => {
    fetch(`${asset("menu.json")}?v=${Date.now()}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((m: Menu | null) => m?.dishes && setMenu(m))
      .catch(() => {});
  }, []);

  const chapters = menu.categories
    .map((c) => ({ c, dishes: menu.dishes.filter((d) => d.categoryId === c.id) }))
    .filter((s) => s.dishes.length);

  // Highlight the chapter currently in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id.replace("cat-", ""))),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("section[id^='cat-']").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [menu]);

  // Keep the active chapter centered in the index bar. Scroll the bar only (never the page),
  // using a relative offset so it works the same in LTR and RTL.
  useEffect(() => {
    const bar = tabs.current;
    const el = bar?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!bar || !el) return;
    const b = bar.getBoundingClientRect();
    const e = el.getBoundingClientRect();
    bar.scrollBy({ left: e.left + e.width / 2 - (b.left + b.width / 2), behavior: "smooth" });
  }, [active]);

  const go = (id: string) => {
    setActive(id);
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="menu">
      {/* Title page */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-20">
        <p className="animate-fade-up flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.24em] text-accent">
          <span className="size-1.5 rounded-full bg-saffron" aria-hidden />
          {t.eyebrow}
        </p>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <h1 className="animate-fade-up font-serif text-[68px] font-light leading-[0.9] tracking-[-0.035em] text-text [animation-delay:80ms] sm:text-[116px] lg:text-[136px] [:lang(ar)_&]:leading-[1.25]">
            {t.titleA} <span className="italic-accent">{t.titleB}</span>
          </h1>
          <div className="animate-fade-up [animation-delay:160ms]">
            <p className="text-[17px] leading-relaxed text-muted">{t.menuIntro}</p>
            <div className="mt-6 flex gap-4 rounded-2xl bg-surface p-5 shadow-card ring-1 ring-hairline">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent" aria-hidden>
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
                  <path d="M12 2.8 20 7.3v9.4l-8 4.5-8-4.5V7.3z" />
                  <path d="m4 7.3 8 4.5 8-4.5M12 11.8v9.4" />
                </svg>
              </span>
              <div>
                <p className="font-serif text-lg font-medium text-text">{t.feature3d}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{t.feature3dText}</p>
              </div>
            </div>
          </div>
        </div>
        <dl className="mt-14 grid grid-cols-3 border-t border-hairline pt-6">
          {[
            [String(menu.dishes.length), t.dishesWord],
            [String(chapters.length), t.categoriesWord],
            ["3D", t.arWord],
          ].map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse gap-1">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</dt>
              <dd className="font-serif text-4xl font-light tabular-nums text-text sm:text-5xl">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Chapter index */}
      <nav aria-label={t.categories} className="sticky top-0 z-30 border-y border-hairline bg-bg/90 backdrop-blur-md">
        <div ref={tabs} className="no-scrollbar mx-auto flex max-w-6xl gap-7 overflow-x-auto px-4 sm:px-6">
          {chapters.map(({ c }, i) => {
            const on = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                data-id={c.id}
                onClick={() => go(c.id)}
                aria-current={on ? "true" : undefined}
                className={`relative min-h-12 shrink-0 whitespace-nowrap text-[14.5px] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-accent after:transition-transform after:duration-300 ${
                  on ? "text-text after:scale-x-100" : "text-muted after:scale-x-0 hover:text-text"
                }`}
              >
                <span className="me-1.5 font-serif italic tabular-nums text-accent">{pad(i + 1)}</span>
                {categoryName(c, lang)}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Chapters */}
      {chapters.map(({ c, dishes }, i) => (
        <section key={c.id} id={`cat-${c.id}`} className="border-b border-hairline last:border-0">
          <div className="mx-auto grid max-w-6xl gap-x-14 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[250px_1fr]">
            <header className="lg:sticky lg:top-24 lg:self-start">
              <p className="font-serif text-5xl font-light italic tabular-nums text-accent sm:text-6xl">{pad(i + 1)}</p>
              <h2 className="mt-2 font-serif text-[34px] font-normal leading-tight tracking-[-0.02em] text-text sm:text-[42px]">
                {categoryName(c, lang)}
              </h2>
              <p className="mt-2 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-muted">
                {pad(dishes.length)} {t.dishesWord}
              </p>
            </header>
            <ul className="mt-4 divide-y divide-hairline lg:mt-0">
              {dishes.map((d) => (
                <DishItem key={d.id} dish={d} />
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
