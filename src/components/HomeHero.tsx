import { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { useLanguage } from "@/contexts/LanguageContext";
import massageImg from "@/assets/yangs-health-hero-01.webp";
import acupunctureImg from "@/assets/yangs-health-acupuncture-01.webp";
import cuppingImg from "@/assets/yangs-health-cupping-01.webp";

// H04 Split Screen. The see-through navy header (80px) runs over the hero, so every target below adds 80px
// and the panel copy keeps a top offset. Phone max(440, min(560, 100svh-80-120)) + 80 · tablet portrait min(70svh, 640) + 80 ·
// laptop/desktop min(80svh, 750, 100svh-80-64) + 80, never below 460 + 80.
const HERO_H =
  "h-[max(520px,min(640px,calc(100svh-120px)))] md:h-[calc(min(70svh,640px)+80px)] lg:h-[max(540px,min(calc(80svh+80px),830px,calc(100svh-64px)))]";

type Cta = { label: string; to?: string; href?: string };
const btnSolid = "bg-gold text-accent-foreground px-7 py-3 font-body text-sm tracking-widest uppercase hover:bg-gold-light transition-colors";
const btnLine = "border border-primary-foreground/50 text-primary-foreground px-7 py-3 font-body text-sm tracking-widest uppercase hover:border-gold hover:text-gold transition-colors";

function CtaLink({ c, cls }: { c: Cta; cls: string }) {
  return c.href ? <a href={c.href} className={cls}>{c.label}</a> : <Link to={c.to!} className={cls}>{c.label}</Link>;
}

/** Solid navy panel on the left (full-width tint on mobile); the photo stays clear on the right. */
function Panel({ eyebrow, title, body, main = false, primary, secondary, index, solid = true }: {
  eyebrow: string; title: ReactNode; body: string; main?: boolean; primary: Cta; secondary?: Cta; index: string; solid?: boolean;
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="relative h-full">
      <div
        className={`absolute inset-y-0 left-0 w-full lg:w-[52%] ${solid ? "bg-navy/90 lg:bg-navy" : ""}`}
        style={solid ? { boxShadow: "inset -1px 0 0 hsl(var(--gold) / .55)" } : undefined}
      />
      <div className="container relative mx-auto flex h-full px-4">
        <div className="flex w-full flex-col justify-center gap-4 pb-14 pt-24 md:gap-5 lg:w-[48%] lg:pr-12 [@media(max-height:760px)]:gap-3">
          <p data-hero-in className="flex items-center gap-4 font-body text-xs uppercase tracking-[0.3em] text-gold md:text-sm">
            <span className="font-display text-2xl normal-case tracking-normal text-gold-light">{index}</span>
            <span className="h-px w-10 bg-gold/60" />
            {eyebrow}
          </p>
          <H data-hero-title className="font-display text-[clamp(34px,min(5vw,8svh),68px)] leading-[1.05] text-primary-foreground">{title}</H>
          <p data-hero-in className="max-w-[480px] font-body text-base leading-relaxed text-primary-foreground/80 md:text-lg [@media(max-height:700px)]:hidden">{body}</p>
          <div data-hero-in className="flex flex-wrap gap-3 pt-2">
            <CtaLink c={primary} cls={btnSolid} />
            {secondary && <CtaLink c={secondary} cls={btnLine} />}
          </div>
        </div>
      </div>
    </div>
  );
}

const HomeHero = () => {
  const { lang, t } = useLanguage();

  const slides = useMemo<HeroSlide[]>(() => [
    {
      kind: "designed", canvas: "dots", reveal: "fade", textFx: "chars",
      content: (
        <Panel
          main index="01"
          eyebrow={t("Years of Experience", "多年经验")}
          title={<>{t("A Lifetime of", "一辈子的")}<br /><span className="italic text-gold">{t("Relaxation", "轻松自在")}</span></>}
          body={t(
            "Our hands let you really feel better. Traditional Chinese Medicine and registered massage therapy in Richmond.",
            "用我们的双手，让您真正舒服起来。列治文中医与注册按摩，一站式照顾。",
          )}
          primary={{ label: t("Book Your Visit", "预约就诊"), to: "/contact" }}
          secondary={{ label: t("Learn More", "了解更多"), to: "/about" }}
        />
      ),
    },
    {
      kind: "photo", src: massageImg, alt: t("Registered massage therapist releasing a client's shoulders", "注册按摩治疗师为客人放松肩颈"),
      reveal: "slices", textFx: "lines",
      content: (
        <Panel
          index="02"
          eyebrow={t("Registered Massage Therapy", "注册按摩治疗")}
          title={<>{t("Pain relief,", "缓解疼痛，")}<br /><span className="italic text-gold">{t("insurance accepted.", "接受保险。")}</span></>}
          body={t(
            "MSP, WCB, ICBC and extended medical insurance accepted for treatment of strain, over-use and chronic pain.",
            "接受 MSP、WCB、ICBC 及补充医疗保险，治疗劳损、肌肉过度使用和慢性疼痛。",
          )}
          primary={{ label: t("RMT Services", "按摩服务"), to: "/rmt" }}
          secondary={{ label: t("Book Your Visit", "预约就诊"), to: "/contact" }}
        />
      ),
    },
    {
      kind: "photo", src: acupunctureImg, alt: t("Acupuncture treatment on the upper back", "针灸治疗"),
      reveal: "zoom", textFx: "blur",
      content: (
        <Panel
          index="03"
          eyebrow={t("Traditional Chinese Medicine", "传统中医")}
          title={<>{t("Acupuncture that", "针灸调理，")}<br /><span className="italic text-gold">{t("restores balance.", "找回平衡。")}</span></>}
          body={t(
            "Needle therapy along the meridians to restore energy flow, ease pain and help the body settle.",
            "疏通经络、调和气血，缓解疼痛，让身体重新放松。",
          )}
          primary={{ label: t("TCM Services", "中医服务"), to: "/tcm" }}
        />
      ),
    },
    {
      kind: "photo", src: cuppingImg, alt: t("Glass cupping therapy on the upper back", "拔罐治疗"),
      reveal: "diagonal", textFx: "words",
      content: (
        <Panel
          index="04"
          eyebrow={t("Cupping · Guasha · Moxibustion", "拔罐 · 刮痧 · 艾灸")}
          title={<>{t("Book today,", "今天预约，")}<br /><span className="italic text-gold">{t("feel lighter tomorrow.", "明天轻松。")}</span></>}
          body={t(
            "Cupping, guasha, moxibustion and foot reflexology at Parker Place, Richmond. Call or book online.",
            "拔罐、刮痧、艾灸和足底按摩，就在列治文百家店。欢迎来电或在线预约。",
          )}
          primary={{ label: t("Call (604) 285-4968", "致电 (604) 285-4968"), href: "tel:6042854968" }}
          secondary={{ label: t("Book Online", "在线预约"), to: "/contact" }}
        />
      ),
    },
  ], [t]);

  return (
    <HeroStage
      key={lang}
      slides={slides}
      className={`bg-navy ${HERO_H}`}
      overlay="linear-gradient(180deg, rgba(14,24,56,.45) 0%, rgba(14,24,56,.05) 30%, rgba(14,24,56,.1) 100%)"
      designedBg="radial-gradient(110% 100% at 80% 50%, #24408a 0%, #172a66 50%, #0f1d47 100%)"
      canvasColor="#d9a441"
      accent="#d9a441"
    />
  );
};

export default HomeHero;
