import type { Metadata, Viewport } from "next";
import { Amiri, Fraunces, Inter, Tajawal } from "next/font/google";
import { BASE_PATH } from "@/lib/asset";
import { LANG_KEY } from "@/lib/i18n";
import "./globals.css";

// Editorial serif (variable: optical size + softness) for display, Inter for reading and UI.
const display = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT", "WONK"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
// Arabic fonts are not preloaded: they only download when the visitor switches to Arabic.
const arabic = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-ar", preload: false });
const arabicDisplay = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ar-display", preload: false });

export const metadata: Metadata = {
  title: "Hôtel Youcef · Restaurant & Menu",
  description: "Le menu du restaurant de l'Hôtel Youcef, Khenchela — crêpes, pizzas, tacos, sandwichs, pâtisseries orientales, desserts et boissons.",
  icons: { icon: `${BASE_PATH}/icon.png`, apple: `${BASE_PATH}/icon.png` },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5efe4" },
    { media: "(prefers-color-scheme: dark)", color: "#16110d" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Applies saved theme and language before first paint.
const themeScript = `(function(){var d=document.documentElement;try{if('scrollRestoration' in history)history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);}catch(e){}try{var t=localStorage.getItem('hy-theme');d.dataset.theme=t==='dark'?'dark':'light';if(!/\\/admin\\/?$/.test(location.pathname)&&localStorage.getItem('${LANG_KEY}')==='ar'){d.lang='ar';d.dir='rtl'}}catch(e){d.dataset.theme='light'}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      dir="ltr"
      data-theme="light"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${arabic.variable} ${arabicDisplay.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
