"use client";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, YoutubeIcon } from "../Icons";
import { useLang } from "../LangProvider";

export function EditorialFooter() {
  const { t } = useLang();
  const label = "text-[11.5px] font-semibold uppercase tracking-[0.22em] text-muted";
  const link = "inline-flex min-h-11 items-center gap-2.5 text-[15px] text-text transition-colors hover:text-accent";
  return (
    <footer id="contact" className="border-t border-hairline bg-surface/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="font-serif text-[56px] font-light leading-none tracking-[-0.035em] sm:text-[104px]">
          <span className="italic-accent">{t.signoff}</span>
        </p>
        <div className="mt-14 grid gap-10 border-t border-hairline pt-10 sm:grid-cols-3">
          <div>
            <p className={label}>{t.findUs}</p>
            <p className="mt-3 flex items-start gap-2.5 text-[15px] leading-relaxed text-text">
              <PinIcon className="mt-0.5 size-[18px] shrink-0 text-accent" />
              {t.address}
            </p>
          </div>
          <div>
            <p className={label}>{t.callUs}</p>
            <a href={site.phoneHref} className={`${link} mt-1`}>
              <PhoneIcon className="size-[18px] text-accent" />
              <span dir="ltr" className="tabular-nums">{site.phone}</span>
            </a>
          </div>
          <div>
            <p className={label}>{t.follow}</p>
            <ul className="mt-1">
              {[
                { href: site.social.facebook, name: "Facebook", Icon: FacebookIcon },
                { href: site.social.instagram, name: "Instagram", Icon: InstagramIcon },
                { href: site.social.youtube, name: "YouTube", Icon: YoutubeIcon },
              ].map(({ href, name, Icon }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
                    <Icon className="size-[18px] text-accent" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-xs text-muted">
          <span className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("emblem.webp")} alt="" width={28} height={28} className="size-7" />
            © {new Date().getFullYear()} Hôtel Youcef · Khenchela
          </span>
          <span>{t.footer}</span>
        </div>
      </div>
    </footer>
  );
}
