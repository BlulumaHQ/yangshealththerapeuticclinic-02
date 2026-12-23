import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { MeridianChart, useZoneTour } from "@/components/chart";
import { SealRing } from "@/components/logo";
import { Magnetic } from "@/components/parts/motion";
import { FACTS, ZONES } from "@/lib/facts";
import { useLang } from "@/lib/i18n";

// Hero 工廠 v2, custom layout "chart triptych": words left, the meridian chart in the middle,
// the point card on the right (tablet: words + chart; phones: chart on top, words below).
// Photo slides switch to "moon gate": words left, the photo seen through a round window
// framed by the client's key-fret ring (it turns slowly).
// Reveals: 1 chart draws itself / 2 moon gate opens (circle from the centre) / 3 hanging scroll
//   unrolls from the top with a rod / 4 folding fan opens (conic sweep).
// Text: 1 masked lines rise / 2 letters brush in (un-blur from the left) / 3 words drop in /
//   4 lines slide from the left.

const SLIDES = [
  { key: "chart", tab: { en: "The chart", zh: "经络" } },
  { key: "rmt", tab: { en: "Massage", zh: "按摩" }, img: "/images/rmt-massage-richmond.webp" },
  { key: "tcm", tab: { en: "Acupuncture", zh: "针灸" }, img: "/images/acupuncture-richmond.webp" },
  { key: "visit", tab: { en: "Parker Place", zh: "百家店" }, img: "/images/acupuncture-supplies.webp" },
] as const;
const MS = 8000;

export function Hero() {
  const { t, lang } = useLang();
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [prev, setPrev] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement[]>([]);
  const first = useRef(true);
  const reduce = useRef(false);
  const { zone, setZone } = useZoneTour(ZONES.length);

  useEffect(() => { reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = root.current?.querySelector<HTMLElement>(`[data-slide="${cur}"]`);
    if (!el || reduce.current) return;
    const ctx = gsap.context(() => {
      const art = el.querySelector<HTMLElement>("[data-art]");
      const ins = el.querySelectorAll("[data-in]");
      if (cur === 0) {
        gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 });
        el.querySelectorAll<SVGPathElement>(".ch-fig path").forEach((p) => { p.style.animation = "none"; void p.getBoundingClientRect(); p.style.animation = ""; });
        gsap.fromTo(el.querySelectorAll("[data-line]"), { yPercent: 105 }, { yPercent: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 0.15 });
        gsap.fromTo(ins, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.08, delay: 0.5 });
      }
      if (cur === 1 && art) {
        gsap.fromTo(art, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(50% at 50% 50%)", duration: 1.15, ease: "expo.inOut" });
        gsap.fromTo(el.querySelector("[data-copy]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
        gsap.fromTo(el.querySelectorAll("[data-ch]"), { x: -10, filter: "blur(8px)", autoAlpha: 0 }, { x: 0, filter: "blur(0px)", autoAlpha: 1, duration: 0.55, ease: "power2.out", stagger: 0.022, delay: 0.3 });
        gsap.fromTo(ins, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.08, delay: 0.85 });
      }
      if (cur === 2 && art) {
        gsap.fromTo(art, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.inOut" });
        gsap.fromTo(el.querySelector("[data-rod]"), { top: "0%", autoAlpha: 1 }, { top: "100%", duration: 1.2, ease: "power3.inOut" }); gsap.to(el.querySelector("[data-rod]"), { autoAlpha: 0, duration: 0.4, delay: 1.25 });
        gsap.fromTo(el.querySelector("[data-copy]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
        gsap.fromTo(el.querySelectorAll("[data-w]"), { y: -26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "back.out(2)", stagger: 0.06, delay: 0.35 });
        gsap.fromTo(ins, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, delay: 0.85 });
      }
      if (cur === 3 && art) {
        const o = { a: 0 };
        gsap.to(o, { a: 360, duration: 1.2, ease: "power2.inOut", onUpdate: () => { art.style.webkitMaskImage = art.style.maskImage = `conic-gradient(from 180deg at 50% 100%, #000 ${o.a}deg, transparent ${o.a}deg)`; }, onComplete: () => { art.style.webkitMaskImage = art.style.maskImage = ""; } });
        gsap.fromTo(el.querySelector("[data-copy]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
        gsap.fromTo(el.querySelectorAll("[data-line]"), { x: -40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.8, ease: "power3.out", stagger: 0.12, delay: 0.3 });
        gsap.fromTo(ins, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.08, delay: 0.8 });
      }
      const img = el.querySelectorAll("img[data-push]");
      if (img.length) gsap.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 9, ease: "none" });
    }, root);
    return () => ctx.revert();
  }, [cur]);

  useEffect(() => {
    bar.current.forEach((b, i) => b && gsap.set(b, { scaleX: i < cur ? 1 : 0 }));
    if (reduce.current || paused) return;
    const b = bar.current[cur];
    const tw = gsap.fromTo(b, { scaleX: 0 }, { scaleX: 1, duration: MS / 1000, ease: "none", onComplete: () => setCur((c) => { setPrev(c); return (c + 1) % SLIDES.length; }) });
    return () => { tw.kill(); };
  }, [cur, paused]);

  const go = useCallback((i: number) => setCur((c) => { if (c !== i) setPrev(c); return i; }), []);
  useEffect(() => { if (prev === null) return; const id = setTimeout(() => setPrev(null), 1500); return () => clearTimeout(id); }, [prev, cur]);
  const vis = (i: number) => (cur === i ? "z-10 visible" : prev === i ? "z-[5] visible" : "invisible z-0");

  const chars = (s: string) => s.split(" ").map((w, i, a) => (
    <span key={i} className="inline-block whitespace-nowrap">
      {Array.from(w).map((c, j) => <span key={j} data-ch className="inline-block">{c}</span>)}
      {i < a.length - 1 ? "\u00a0" : ""}
    </span>
  ));
  const words = (s: string) => (lang === "zh" ? s.split(/(?<=[，。、])/) : s.split(" ")).map((w, i) => <span key={i} data-w className="inline-block">{w}{lang === "zh" ? "" : "\u00a0"}</span>);

  const z = ZONES[zone];
  // Header is 68px on phones, 88px from md up.
  const H = "h-[max(470px,min(600px,calc(100svh-188px)))] md:h-[min(70svh,640px)] lg:h-[max(500px,min(80svh,750px,calc(100svh-188px)))]";
  const h2 = "mt-3 max-w-[14ch] text-[32px] md:text-[42px] lg:text-[clamp(42px,min(4.1vw,7.6svh),64px)] [[data-lang=zh]_&]:text-[30px] md:[[data-lang=zh]_&]:text-[38px] lg:[[data-lang=zh]_&]:text-[clamp(36px,min(3.4vw,6.6svh),52px)]";
  const copyCol = "wrap relative flex h-full flex-col justify-end pb-[78px] md:mx-0 md:w-[46%] md:max-w-none md:justify-center md:pb-[70px] lg:w-[42%] lg:pl-[max(48px,calc((100vw-1280px)/2+48px))]";
  // Moon gate: right side on desktop, top on phones.
  const gate = "absolute aspect-square left-1/2 top-[14px] w-[min(64%,270px)] -translate-x-1/2 md:left-auto md:right-[4%] md:top-1/2 md:w-[min(48vw,calc(100%-90px))] md:-translate-y-1/2 md:translate-x-0 lg:right-[max(5%,calc((100vw-1280px)/2+40px))] lg:w-[min(44vw,calc(100%-100px))]";

  return (
    <section
      ref={root}
      data-chart-host
      className={`hero relative overflow-hidden bg-porcelain text-ink ${H}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={t({ en: "Introduction", zh: "简介" })}
    >
      <div className="glaze absolute inset-0" aria-hidden="true" />

      {/* Slide 1 — the meridian chart */}
      <div data-slide="0" className={`absolute inset-0 ${vis(0)}`} aria-hidden={cur !== 0}>
        <SealRing className="ring-spin pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-auto -translate-x-1/2 -translate-y-1/2 text-cobalt opacity-[0.07] max-md:top-[22%] max-md:h-[62%] md:left-[56%] lg:left-1/2" />
        <div className="absolute left-1/2 top-[8px] h-[40%] w-[86%] -translate-x-1/2 md:left-auto md:right-[2%] md:top-[4%] md:h-[92%] md:w-[50%] md:translate-x-0 lg:left-[41%] lg:right-auto lg:w-[33%]">
          <MeridianChart zone={zone} onZone={setZone} className="h-full w-full cursor-crosshair" />
        </div>
        <div className={`${copyCol} lg:w-[40%]`}>
          <p data-in className="label text-cobalt"><span className="max-sm:hidden">{FACTS.zhName} · </span><span className="sm:hidden">{t({ en: "Acupuncture & RMT · ", zh: "针灸与注册按摩 · " })}</span>{t({ en: "Richmond, BC", zh: "列治文" })}</p>
          <h1 className="mt-3 text-[34px] md:mt-4 md:text-[44px] lg:text-[clamp(44px,min(4.3vw,8svh),68px)] [[data-lang=zh]_&]:text-[32px] md:[[data-lang=zh]_&]:text-[40px] lg:[[data-lang=zh]_&]:text-[clamp(38px,min(3.5vw,6.8svh),56px)]">
            <span className="block overflow-hidden pb-[0.06em]"><span data-line className="block">{t({ en: "Find the point.", zh: "找准穴位，" })}</span></span>
            <span className="block overflow-hidden pb-[0.08em]"><span data-line className="block italic text-cobalt [[data-lang=zh]_&]:not-italic">{t({ en: "Ease the pain.", zh: "缓解疼痛。" })}</span></span>
          </h1>
          <p data-in className="mt-3 max-w-[40ch] text-[16px] leading-[1.55] text-slate max-md:hidden md:mt-4 md:text-[18px]">
            {t({ en: "Acupuncture, Chinese medicine and registered massage therapy in one clinic inside Parker Place.", zh: "针灸、中医与注册按摩，在百家店商场内一站式照顾。" })}
          </p>
          <div data-in className="mt-5 flex flex-wrap items-center gap-2 sm:gap-3 md:mt-6">
            <Magnetic><a href="#book" className="btn btn-cobalt max-sm:!px-5">{t({ en: "Book a visit", zh: "预约就诊" })}</a></Magnetic>
            <a href={FACTS.tel} className="btn btn-line max-sm:!px-4 tnum">{FACTS.phone}</a>
          </div>
        </div>
        {/* Point card (desktop) */}
        <div className="absolute right-[max(40px,calc((100vw-1280px)/2+40px))] top-1/2 hidden w-[22%] max-w-[290px] -translate-y-1/2 lg:block" aria-live="polite">
          <div className="pcard">
            <p className="label !text-[13px] text-cobalt">{t({ en: "Point", zh: "穴位" })} {String(zone + 1).padStart(2, "0")} / {String(ZONES.length).padStart(2, "0")}</p>
            <p className="mt-3 font-zh text-[40px] leading-none text-night">{z.pt.zh}</p>
            <p className="mt-1 text-[15px] text-slate">{z.pt.py} · {t(z.label)}</p>
            <div className="my-4 h-px bg-line" />
            <p className="text-[15px] text-slate">{t({ en: "We often see", zh: "常见调理" })}</p>
            <p key={zone} className="pcard-cond mt-1 font-display text-[22px] leading-[1.2] text-ink [[data-lang=zh]_&]:font-zh">{t(z.cond)}</p>
            <div className="mt-4 flex gap-1.5">
              {ZONES.map((zz, i) => (
                <button key={zz.id} onClick={() => setZone(i)} className="grid h-11 w-8 place-items-center" aria-label={`${zz.pt.py}: ${t(zz.cond)}`} aria-pressed={i === zone}>
                  <span className={`block h-2.5 w-2.5 rounded-full border border-cobalt transition-colors ${i === zone ? "bg-gold-d border-gold-d" : "bg-transparent"}`} />
                </button>
              ))}
            </div>
          </div>
          <p className="mt-4 text-[15px] text-slate [@media(max-height:840px)]:hidden">{t({ en: "Move across the chart. Click to place a needle.", zh: "在经络图上移动游标，点一下可以下针。" })}</p>
        </div>
        {/* Phones / tablets: one line under the chart */}
        <p className="absolute inset-x-0 top-[calc(8px+40%)] text-center text-[15px] text-slate md:hidden" aria-live="polite">
          <span className="font-zh text-night">{z.pt.zh}</span> · {t(z.cond)}
        </p>
      </div>

      {/* Slide 2 — massage therapy */}
      <div data-slide="1" className={`absolute inset-0 ${vis(1)}`} aria-hidden={cur !== 1}>
        <MoonGate cls={gate} src={SLIDES[1].img} alt={t({ en: "A massage therapist working on a client's back", zh: "按摩治疗师为客人放松背部" })} />
        <div data-copy className={copyCol}>
          <p data-in className="label text-cobalt">{t({ en: "Registered massage therapy", zh: "注册按摩治疗" })}</p>
          <h2 className={h2}>{lang === "zh" ? words(t({ en: "", zh: "缓解疼痛，接受保险。" })) : chars("Pain relief, insurance accepted.")}</h2>
          <p data-in className="mt-3 max-w-[38ch] text-[16px] text-slate md:text-[18px] [@media(max-height:760px)]:max-md:hidden">{t({ en: "MSP, WCB, ICBC and extended health plans accepted. 30 to 90 minute treatments.", zh: "接受 MSP、WCB、ICBC 及补充医疗保险。疗程 30 至 90 分钟。" })}</p>
          <div data-in className="mt-5 flex flex-wrap gap-2 sm:gap-3"><a href="#rates" className="btn btn-cobalt">{t({ en: "See the rates", zh: "查看价目" })}</a></div>
        </div>
      </div>

      {/* Slide 3 — acupuncture & TCM */}
      <div data-slide="2" className={`absolute inset-0 ${vis(2)}`} aria-hidden={cur !== 2}>
        <MoonGate cls={gate} src={SLIDES[2].img} alt={t({ en: "Fine acupuncture needles placed along a patient's upper back", zh: "细针沿背部穴位刺入" })} scroll />
        <div data-copy className={copyCol}>
          <p data-in className="label text-cobalt">{t({ en: "Acupuncture & Chinese medicine", zh: "针灸与中医" })}</p>
          <h2 className={h2}>{words(t({ en: "Two or three treatments, one visit.", zh: "一次就诊，两三种疗法。" }))}</h2>
          <p data-in className="mt-3 max-w-[38ch] text-[16px] text-slate md:text-[18px] [@media(max-height:760px)]:max-md:hidden">{t({ en: "Combine acupuncture, cupping or guasha in one session at the standard rate of $65 an hour.", zh: "每次可搭配针灸、拔罐或刮痧，标准收费每小时 $65。" })}</p>
          <div data-in className="mt-5 flex flex-wrap gap-2 sm:gap-3"><a href="#cabinet" className="btn btn-cobalt">{t({ en: "Our treatments", zh: "服务项目" })}</a></div>
        </div>
      </div>

      {/* Slide 4 — Parker Place */}
      <div data-slide="3" className={`absolute inset-0 ${vis(3)}`} aria-hidden={cur !== 3}>
        <MoonGate cls={gate} src={SLIDES[3].img} alt={t({ en: "Acupuncture needles, cotton and towels laid out on a treatment table", zh: "治疗台上的针灸针、棉球与毛巾" })} />
        <div data-copy className={copyCol}>
          <p data-in className="label text-cobalt">{t({ en: "Unit 1140 · Parker Place", zh: "百家店 1140 号" })}</p>
          <h2 className={h2}>
            <span data-line className="block">{t({ en: "Right in central", zh: "就在列治文" })}</span>
            <span data-line className="block italic text-cobalt [[data-lang=zh]_&]:not-italic">{t({ en: "Richmond.", zh: "市中心。" })}</span>
          </h2>
          <p data-in className="mt-3 max-w-[38ch] text-[16px] text-slate md:text-[18px] [@media(max-height:760px)]:max-md:hidden">{t(FACTS.access)} {t(FACTS.hoursShort)}.</p>
          <div data-in className="mt-5 flex flex-wrap gap-2 sm:gap-3"><a href="#visit" className="btn btn-cobalt">{t({ en: "How to find us", zh: "到店指南" })}</a></div>
        </div>
      </div>

      {/* Controls: four needles that go in as the slide runs */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="wrap flex items-center gap-1 pb-3 md:pb-5" role="tablist" aria-label={t({ en: "Slides", zh: "幻灯片" })}>
          {SLIDES.map((s, i) => (
            <button
              key={s.key}
              role="tab"
              aria-selected={cur === i}
              aria-label={`${i + 1}: ${t(s.tab)}`}
              onClick={() => go(i)}
              className={`relative flex min-h-[44px] min-w-[58px] flex-col justify-center gap-2 px-1 text-left text-[15px] md:min-w-[132px] ${cur === i ? "text-ink" : "text-slate hover:text-ink"}`}
            >
              <span className="flex items-center gap-2"><span className="tnum font-semibold">0{i + 1}</span><span className="hidden md:inline">{t(s.tab)}</span></span>
              <span className="needle-bar relative block h-[2px] w-full bg-ink/15">
                <span ref={(e) => { if (e) bar.current[i] = e; }} className="block h-full origin-left scale-x-0 bg-gold-d" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function MoonGate({ cls, src, alt, scroll = false }: { cls: string; src: string; alt: string; scroll?: boolean }) {
  return (
    <div className={cls}>
      <SealRing className="ring-spin pointer-events-none absolute -inset-[9%] h-[118%] w-[118%] text-cobalt opacity-[0.16]" />
      <div className="absolute inset-0 rounded-full border border-gold-d/60" />
      <div data-art className="absolute inset-[3.5%] overflow-hidden rounded-full bg-night">
        <img data-push src={src} alt={alt} width={1200} height={1200} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      {scroll && <span data-rod className="invisible pointer-events-none absolute left-[2%] right-[2%] top-full h-[6px] -translate-y-1/2 rounded-full bg-gold-d shadow-[0_3px_8px_rgba(14,31,77,.35)]" aria-hidden="true" />}
    </div>
  );
}
