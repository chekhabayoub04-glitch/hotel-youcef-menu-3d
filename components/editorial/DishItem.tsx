"use client";
import { useState } from "react";
import { useARSupport } from "@/hooks/useARSupport";
import { asset } from "@/lib/asset";
import { dishDesc, dishName, formatPrice } from "@/lib/i18n";
import type { Dish } from "@/lib/types";
import { DishAR, DishARSheet } from "../DishAR";
import { useLang } from "../LangProvider";
import { ModelThumb } from "../sept/ModelThumb";

/** One dish, printed-menu style: 3D thumbnail · name ……… price · note · AR action. */
export function DishItem({ dish }: { dish: Dish }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const src = dish.model3dUrl ? asset(dish.model3dUrl) : null;
  const ar = useARSupport(open ? src : null);
  const desc = dishDesc(dish, lang);
  return (
    <li className={`flex gap-4 py-6 sm:gap-6 ${dish.available ? "" : "opacity-55"}`}>
      <ModelThumb dish={dish} onEnlarge={() => setOpen(true)} className="w-[104px] sm:w-36" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-baseline gap-3">
          <h3 className="font-serif text-[19px] font-medium leading-snug text-text sm:text-[22px]">{dishName(dish, lang)}</h3>
          <span className="leader hidden sm:block" aria-hidden />
          <span className="ms-auto shrink-0 whitespace-nowrap font-serif text-[18px] tabular-nums text-gold sm:ms-0 sm:text-xl">
            {formatPrice(dish.prices[0] ?? 0, lang)}
          </span>
        </div>
        {desc && <p className="mt-1 text-[15px] leading-relaxed text-muted">{desc}</p>}
        {!dish.available && <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{t.soldOut}</p>}
        {dish.available && src && (
          <div className="mt-auto pt-3">
            <DishAR dish={dish} viewerButton={false} />
          </div>
        )}
      </div>
      {open && src && (
        <DishARSheet
          dish={dish}
          src={dish.modelArUrl ? asset(dish.modelArUrl) : src}
          iosSrc={dish.modelIosUrl ? asset(dish.modelIosUrl) : undefined}
          ar={ar}
          onClose={() => setOpen(false)}
        />
      )}
    </li>
  );
}
