import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PREVIEW_MODE } from "@/lib/site";
import { PREVIEW_OWNER } from "@/lib/preview";
import { FACTS, MENU } from "@/lib/facts";
import { LangProvider, useLang } from "@/lib/i18n";
import { FakeLink } from "@/components/fake-link";
import { BigChars, Lockup, Seal, SealRing } from "@/components/logo";

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <button
      onClick={() => setLang(lang === "en" ? "zh" : "en")}
      className="grid h-11 min-w-11 place-items-center rounded-full border border-cobalt/35 px-3 text-[15px] font-semibold text-cobalt transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
      aria-label={lang === "en" ? "切换至中文" : "Switch to English"}
      lang={lang === "en" ? "zh-Hans" : "en"}
    >
      {lang === "en" ? "中文" : "EN"}
    </button>
  );
}

// Header: porcelain bar, the client's seal + wordmark (60px desktop / 44px phone, shrink-0).
// Language switch outside the menu button.
export function SiteHeader() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 12);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sticky top-0 z-40 border-b bg-porcelain/95 backdrop-blur transition-[border-color,box-shadow] duration-300 ${solid || open ? "border-line shadow-[0_10px_30px_-22px_rgba(14,31,77,.6)]" : "border-transparent"}`}>
      <div className="wrap flex h-[68px] items-center justify-between gap-4 md:h-[88px]">
        <Link to="/" className="flex h-[44px] shrink-0 items-center no-underline md:h-[60px]" aria-label={t({ en: "Yang's Health Therapeutic Clinic, home", zh: "百医堂中医诊所 首页" })}>
          <Lockup className="h-full" />
        </Link>
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
          {MENU.map((m) => (
            <FakeLink key={m.href} href={m.href} className="navl text-[16px] text-ink no-underline">{t(m.label)}</FakeLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <LangSwitch />
          <a href={FACTS.tel} className="btn btn-cobalt tnum !min-h-[44px] !px-5 !text-[15px] max-md:hidden">{FACTS.phone}</a>
          <button
            className="grid h-11 w-11 place-items-center xl:hidden"
            aria-label={open ? t({ en: "Close menu", zh: "关闭菜单" }) : t({ en: "Open menu", zh: "打开菜单" })}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-[2px] w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-[6px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-3 h-[2px] w-6 bg-cobalt transition-transform duration-300 ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="wrap border-t border-line pb-7 pt-2 xl:hidden" aria-label="Mobile">
          {MENU.map((m) => (
            <FakeLink key={m.href} href={m.href} className="flex items-center justify-between border-b border-line py-4 text-[20px] text-ink no-underline">
              {t(m.label)}<span className="h-2 w-2 rounded-full border border-cobalt" aria-hidden="true" />
            </FakeLink>
          ))}
          <a href={FACTS.tel} className="btn btn-cobalt tnum mt-5 w-full">{t({ en: "Call", zh: "致电" })} {FACTS.phone}</a>
        </nav>
      )}
    </header>
  );
}

// Footer: the seal's key-fret ring rises over the bottom edge like a porcelain plate and turns
// with the cursor. The phone number is set large; 百醫堂 calligraphy is the last mark on the page.
export function SiteFooter() {
  const { t } = useLang();
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ring.current; if (!el || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, cur = 0, raf = 0;
    const move = (e: PointerEvent) => { tx = (e.clientX / innerWidth - 0.5) * 60; };
    const loop = () => { cur += (tx - cur) * 0.06; el.style.transform = `translateX(-50%) rotate(${cur.toFixed(2)}deg)`; raf = requestAnimationFrame(loop); };
    addEventListener("pointermove", move); raf = requestAnimationFrame(loop);
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-night text-white">
      <div className="fret-band" aria-hidden="true" />
      <div ref={ring} className="pointer-events-none absolute left-1/2 top-[62%] w-[min(1100px,150vw)] -translate-x-1/2 text-gold opacity-[0.12] md:top-[46%]" aria-hidden="true">
        <SealRing className="h-auto w-full" />
      </div>
      <div className="wrap relative grid gap-9 pb-8 pt-12 md:grid-cols-[1.4fr_1fr] md:gap-14 md:pb-12 md:pt-20">
        <div>
          <p className="label !text-[13px] text-gold">{t({ en: "Call to book", zh: "电话预约" })}</p>
          <a href={FACTS.tel} className="tnum mt-2 inline-block font-display text-[44px] leading-none text-white no-underline hover:text-gold md:text-[76px]">{FACTS.phone}</a>
          <p className="mt-4 text-[17px] text-mist">{t(FACTS.unit)} · {FACTS.street}</p>
          <p className="text-[17px] text-mist">{t(FACTS.hours)}</p>
          <a href={`mailto:${FACTS.email}`} className="ulink mt-3 inline-block break-all text-[16px] text-white">{FACTS.email}</a>
        </div>
        <div className="flex flex-col justify-between gap-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[16px] md:grid md:gap-2">
            <li><Link to="/" className="no-underline hover:text-gold">{t({ en: "Home", zh: "首页" })}</Link></li>
            {MENU.map((m) => <li key={m.href}><FakeLink href={m.href} className="no-underline hover:text-gold">{t(m.label)}</FakeLink></li>)}
          </ul>
          <div className="flex items-center gap-4">
            <Seal className="h-16 w-16 shrink-0" />
            <BigChars className="h-11 w-auto text-gold" />
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 bg-night/80">
        <div className="wrap flex flex-col gap-1.5 py-5 text-[15px] text-mist md:flex-row md:flex-wrap md:justify-between">
          <span>© {year} {FACTS.name}. {t({ en: "All rights reserved.", zh: "版权所有。" })}</span>
          <span>{t({ en: "Web design by", zh: "网站设计：" })} <a href={PREVIEW_OWNER.url} className="ulink text-white">{PREVIEW_OWNER.name}</a></span>
          <span className="w-full">{t({ en: "Design concept for portfolio purposes only. Not the official website of Yang's Health Therapeutic Clinic.", zh: "此为作品集设计概念，并非百医堂中医诊所的官方网站。" })}</span>
          {PREVIEW_MODE && <span className="w-full">{t({ en: `Design preview. All images and design © ${PREVIEW_OWNER.name} until purchase.`, zh: `设计预览。所有图片与设计在购买前版权属 ${PREVIEW_OWNER.name}。` })}</span>}
        </div>
      </div>
    </footer>
  );
}

// Loader: the seal is pressed onto the page like a stamp, the key-fret ring turns into place,
// the characters print, the sheet lifts.
export function Loader() {
  return (
    <div className="ld-sheet" aria-hidden="true">
      <div className="ld-box">
        <Seal className="ld-seal h-full w-full" />
        <span className="ld-ink" />
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <SiteHeader />
      <main id="main" className="relative">{children}</main>
      <SiteFooter />
    </LangProvider>
  );
}
