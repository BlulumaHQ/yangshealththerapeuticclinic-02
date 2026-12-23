import { useState, type FormEvent, type ReactNode } from "react";
import { Layout } from "@/components/site-chrome";
import { Hero } from "@/components/hero";
import { BigChars, Seal, SealRing } from "@/components/logo";
import { FakeLink } from "@/components/fake-link";
import { FadeUp, Magnetic, Tilt } from "@/components/parts/motion";
import { FACTS, ICBC, INSURERS, MSP, RMT_RATES, SERVICES, TCM_RATE, TEAM } from "@/lib/facts";
import { useLang } from "@/lib/i18n";
import { useContact } from "@/lib/use-contact";

export function Home() {
  return (
    <Layout>
      <Hero />
      <Cover />
      <Two />
      <Cabinet />
      <Rates />
      <Visit />
    </Layout>
  );
}

/** Section label sitting on the page-long meridian line, with its acupoint. */
function Eyebrow({ n, children, dark = false }: { n: string; children: ReactNode; dark?: boolean }) {
  return (
    <p className={`label relative flex items-center gap-3 ${dark ? "text-gold" : "text-cobalt"}`}>
      <span className={`pt ${dark ? "pt-dark" : ""}`} aria-hidden="true" />
      <span className="tnum opacity-80">{n}</span>
      <span className={`h-px w-8 ${dark ? "bg-gold/50" : "bg-cobalt/40"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

// 1 · Insurance: a porcelain rim band. Seal bullets between the plans.
function Cover() {
  const { t } = useLang();
  return (
    <section className="relative bg-night text-white">
      <div className="mline mline-dark" aria-hidden="true" />
      <div className="fret-band" aria-hidden="true" />
      <div className="wrap grid gap-5 py-9 md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:py-11">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-[26px] md:text-[30px] [[data-lang=zh]_&]:font-zh">
          {INSURERS.map((x, i) => (
            <li key={x.en} className="flex items-center gap-5">
              {i > 0 && <Seal className="h-6 w-6 opacity-90" />}
              <span className={i === 3 ? "text-[20px] md:text-[22px]" : ""}>{t(x)}</span>
            </li>
          ))}
        </ul>
        <p className="max-w-[60ch] text-[16px] leading-[1.6] text-mist md:text-[17px]">{t(ICBC)}</p>
      </div>
      <div className="fret-band" aria-hidden="true" />
    </section>
  );
}

// 2 · Two traditions in one clinic: the two practitioners, meeting on one centre line.
function Two() {
  const { t } = useLang();
  return (
    <section id="about" className="relative overflow-hidden bg-porcelain py-20 md:py-28">
      <div className="mline" aria-hidden="true" />
      <BigChars className="pointer-events-none absolute -right-[4%] top-10 w-[46%] text-cobalt opacity-[0.05] max-md:w-[80%] max-md:top-4" />
      <div className="wrap relative">
        <Eyebrow n="01">{t({ en: "About the clinic", zh: "关于诊所" })}</Eyebrow>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <h2 className="max-w-[17ch] text-[36px] md:text-[52px] [[data-lang=zh]_&]:text-[32px] md:[[data-lang=zh]_&]:text-[44px]">
            {t({ en: "Chinese medicine and Western therapy,", zh: "中西结合，" })} <span className="italic text-cobalt [[data-lang=zh]_&]:not-italic">{t({ en: "in one room.", zh: "对症调理。" })}</span>
          </h2>
          <div className="text-[17px] leading-[1.7] text-slate md:pt-3">
            <p>{t({ en: "Yang's Health Therapeutic Clinic brings Traditional Chinese Medicine and Western massage therapy together, with a focus on pain.", zh: "百医堂中医诊所将传统中医与西方按摩治疗相结合，专注于疼痛的预防和调理。" })}</p>
            <p className="mt-4">{t({ en: "The team has long experience with disc herniation, frozen shoulder, thoracic outlet syndrome, sciatic nerve lesions, whiplash, headaches and sports injuries.", zh: "我们在椎间盘突出、肩周炎、胸廓出口综合征、坐骨神经损伤、挥鞭伤、头痛和运动损伤等方面经验丰富。" })}</p>
            <FakeLink href="/about" className="ulink mt-6 inline-block text-cobalt">{t({ en: "More about us", zh: "了解更多" })}</FakeLink>
          </div>
        </div>

        <div className="relative mt-14 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-0">
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-[repeating-linear-gradient(180deg,var(--color-cobalt)_0_2px,transparent_2px_9px)] opacity-50 md:block" aria-hidden="true" />
          {TEAM.map((p, i) => (
            <FadeUp key={p.id}>
              <Tilt max={4} className={`h-full ${i === 0 ? "md:pr-10" : "md:pl-10"}`}>
                <article className={`person relative h-full overflow-hidden rounded-[2px] p-7 md:p-9 ${i === 0 ? "bg-night text-white" : "bg-white text-ink ring-1 ring-line"}`}>
                  <SealRing className={`pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 ${i === 0 ? "text-gold opacity-[0.14]" : "text-cobalt opacity-[0.08]"}`} />
                  <p className={`label !text-[13px] ${i === 0 ? "text-gold" : "text-cobalt"}`}>{t(p.side)}</p>
                  <h3 className="mt-4 text-[32px] md:text-[38px]">{p.name}</h3>
                  <p className={`mt-1 text-[16px] font-semibold ${i === 0 ? "text-gold" : "text-cobalt"}`}>{t(p.role)}</p>
                  <p className={`relative mt-4 max-w-[46ch] text-[16px] leading-[1.65] ${i === 0 ? "text-mist" : "text-slate"}`}>{t(p.bio)}</p>
                </article>
              </Tilt>
            </FadeUp>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <img src="/images/logo-rmt-cmt-seals.png" alt={t({ en: "Registered Massage Therapist and College of Massage Therapists of BC seals", zh: "RMT 注册按摩治疗师与 BC 省按摩治疗师学院标志" })} width={305} height={133} className="h-14 w-auto" />
        </div>
      </div>
    </section>
  );
}

// 3 · The medicine cabinet (百子柜): each treatment is a drawer. Hover or tap pulls it out.
function Cabinet() {
  const { t } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="cabinet" className="relative overflow-hidden bg-cobalt-d py-20 text-white md:py-28">
      <div className="mline mline-dark" aria-hidden="true" />
      <div className="fret-pattern absolute inset-0 opacity-[0.07]" aria-hidden="true" />
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow n="02" dark>{t({ en: "Treatments", zh: "服务项目" })}</Eyebrow>
            <h2 className="mt-5 max-w-[16ch] text-[36px] md:text-[52px] [[data-lang=zh]_&]:text-[32px] md:[[data-lang=zh]_&]:text-[44px]">{t({ en: "Six drawers in the cabinet.", zh: "药柜里的六个抽屉。" })}</h2>
          </div>
          <p className="max-w-[40ch] text-[17px] text-mist">{t({ en: "Pull a drawer to see what each treatment is. Two or three can be combined in one visit.", zh: "拉开抽屉，看看每一种疗法。一次就诊可以搭配两三种。" })}</p>
        </div>
        <ul className="cabinet mt-12 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const on = open === s.id;
            return (
              <li key={s.id} className={`drawer ${on ? "is-open max-lg:col-span-2" : ""}`} onMouseEnter={() => setOpen(s.id)} onMouseLeave={() => setOpen((o) => (o === s.id ? null : o))}>
                <button className="drawer-front" aria-expanded={on} aria-controls={`dr-${s.id}`} onClick={() => setOpen((o) => (o === s.id ? null : s.id))}>
                  <span className="plate">
                    <span className="font-zh text-[28px] leading-none text-night md:text-[34px]">{s.zh}</span>
                    <span className="mt-1.5 block text-[15px] font-semibold leading-tight text-cobalt">{t(s.name)}</span>
                  </span>
                  <span className="pull" aria-hidden="true" />
                  <span className="absolute left-3 top-2 tnum text-[14px] text-gold/80" aria-hidden="true">0{i + 1}</span>
                </button>
                <div id={`dr-${s.id}`} className="drawer-body" role="region" aria-label={t(s.name)}>
                  <div className="drawer-inner">
                    <img src={s.img} alt="" width={1200} height={1200} loading="lazy" className="h-[150px] w-full object-cover md:h-[170px]" />
                    <p className="p-5 text-[16px] leading-[1.6] text-ink">{t(s.text)}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <FakeLink href="/tcm" className="btn btn-gold">{t({ en: "Chinese medicine", zh: "中医治疗" })}</FakeLink>
          <FakeLink href="/rmt" className="btn btn-line-l">{t({ en: "Massage therapy", zh: "注册按摩" })}</FakeLink>
        </div>
      </div>
    </section>
  );
}

// 4 · Rates on a prescription slip (处方笺), stamped with the seal.
function Rates() {
  const { t } = useLang();
  return (
    <section id="rates" className="relative overflow-hidden bg-porcelain py-20 md:py-28">
      <div className="mline" aria-hidden="true" />
      <div className="wrap relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Eyebrow n="03">{t({ en: "Rates", zh: "价目表" })}</Eyebrow>
          <h2 className="mt-5 max-w-[14ch] text-[36px] md:text-[52px] [[data-lang=zh]_&]:text-[32px] md:[[data-lang=zh]_&]:text-[44px]">{t({ en: "Clear prices,", zh: "明码标价，" })} <span className="italic text-cobalt [[data-lang=zh]_&]:not-italic">{t({ en: "GST included.", zh: "已含 GST。" })}</span></h2>
          <p className="mt-5 max-w-[42ch] text-[17px] leading-[1.7] text-slate">{t(MSP)}</p>
          <p className="mt-3 max-w-[42ch] text-[17px] leading-[1.7] text-slate">{t(ICBC)}</p>
        </div>
        <FadeUp>
          <div className="slip relative">
            <Seal className="stamp absolute -bottom-8 -right-3 h-24 w-24 md:-right-8 md:h-28 md:w-28" />
            <div className="flex items-baseline justify-between border-b-2 border-cobalt pb-3">
              <p className="font-zh text-[26px] text-night">处方笺</p>
              <p className="text-[15px] text-slate">{FACTS.name}</p>
            </div>
            <p className="label mt-6 !text-[13px] text-cobalt">{t({ en: "Registered massage therapy", zh: "注册按摩治疗" })}</p>
            <ul className="mt-2">
              {RMT_RATES.map((r) => (
                <li key={r.price} className="rule-row">
                  <span>{t(r.dur)}</span><span className="dots" aria-hidden="true" /><span className="tnum font-display text-[24px] text-night">{r.price}</span>
                </li>
              ))}
            </ul>
            <p className="label mt-8 !text-[13px] text-cobalt">{t({ en: "Chinese medicine", zh: "中医治疗" })}</p>
            <ul className="mt-2">
              <li className="rule-row"><span>{t(TCM_RATE.label)}</span><span className="dots" aria-hidden="true" /><span className="tnum font-display text-[24px] text-night">{TCM_RATE.price}</span></li>
            </ul>
            <p className="mt-4 pr-20 text-[15px] text-slate md:pr-24">{t({ en: "Combine 2–3 treatments in one session, e.g. acupuncture + cupping + guasha.", zh: "每次可搭配 2–3 种疗法，如针灸 + 拔罐 + 刮痧。" })}</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

// 5 · Visit + booking: the mall directory with our unit, and a registration card.
function Visit() {
  const { t } = useLang();
  const { send, state } = useContact();
  const [service, setService] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    send({
      name: f.get("name"), email: f.get("email"), phone: f.get("phone"),
      message: `${service ? `Service: ${service}\n` : ""}${String(f.get("message") || "").trim() || "(no message)"}`,
      company_website: f.get("company_website"),
    });
  };
  const opts = [
    { en: "Registered massage therapy", zh: "注册按摩治疗" },
    ...SERVICES.slice(1).map((s) => s.name),
  ];
  return (
    <section id="visit" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="mline" aria-hidden="true" />
      <div className="wrap relative grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow n="04">{t({ en: "Visit us", zh: "到店指南" })}</Eyebrow>
          <h2 className="mt-5 max-w-[15ch] text-[36px] md:text-[52px] [[data-lang=zh]_&]:text-[32px] md:[[data-lang=zh]_&]:text-[44px]">{t({ en: "Lower level, Parker Place.", zh: "百家店商场地下层。" })}</h2>
          <dl className="mt-8 grid gap-5 text-[17px]">
            <div><dt className="label !text-[13px] text-cobalt">{t({ en: "Address", zh: "地址" })}</dt><dd className="mt-1">{t(FACTS.unit)}<br />{FACTS.street}</dd></div>
            <div><dt className="label !text-[13px] text-cobalt">{t({ en: "Hours", zh: "营业时间" })}</dt><dd className="mt-1">{t(FACTS.hours)}</dd></div>
            <div><dt className="label !text-[13px] text-cobalt">{t({ en: "Phone & email", zh: "电话与邮箱" })}</dt><dd className="mt-1"><a href={FACTS.tel} className="ulink tnum text-cobalt">{FACTS.phone}</a><br /><a href={`mailto:${FACTS.email}`} className="ulink break-all text-cobalt">{FACTS.email}</a></dd></div>
          </dl>
          <figure className="mt-8">
            <img src="/images/parker-place-directory.webp" alt={t({ en: "Parker Place lower level directory, our unit marked in blue near the Hazelbridge Way side", zh: "百家店地下层平面图，蓝色标记为本诊所位置" })} width={1200} height={672} loading="lazy" className="w-full rounded-[2px] ring-1 ring-line" />
            <figcaption className="mt-2 text-[15px] text-slate">{t({ en: "Look for the blue marker. Easy to reach by car or the Canada Line.", zh: "请找图中蓝色标记。自驾或乘坐天车均可到达。" })}</figcaption>
          </figure>
        </div>

        <div id="book" className="scroll-mt-28">
          <form onSubmit={submit} className="card-reg relative">
            <div className="flex items-center gap-4 border-b border-line pb-5">
              <Seal className="h-14 w-14 shrink-0" />
              <div>
                <p className="font-display text-[26px] leading-tight text-night [[data-lang=zh]_&]:font-zh">{t({ en: "Book an appointment", zh: "预约咨询" })}</p>
                <p className="text-[15px] text-slate">{t({ en: "Leave your details and we will find a time.", zh: "留下联系方式，我们会为您安排时间。" })}</p>
              </div>
            </div>
            {state === "done" ? (
              <div className="py-12 text-center">
                <svg viewBox="0 0 52 52" className="tick mx-auto h-16 w-16" aria-hidden="true"><circle cx="26" cy="26" r="24" fill="none" stroke="#154FCD" strokeWidth="2.5" /><path d="M15 27l7 7 15-16" fill="none" stroke="#154FCD" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <p className="mt-5 font-display text-[26px] text-night [[data-lang=zh]_&]:font-zh">{t({ en: "Thank you. We will be in touch soon.", zh: "谢谢！我们会尽快与您联系。" })}</p>
              </div>
            ) : (
              <div className="mt-6 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t({ en: "Your name", zh: "您的姓名" })}><input name="name" required autoComplete="name" className="field" /></Field>
                  <Field label={t({ en: "Phone", zh: "电话号码" })}><input name="phone" type="tel" required autoComplete="tel" className="field" /></Field>
                </div>
                <Field label={t({ en: "Email", zh: "电子邮箱" })}><input name="email" type="email" required autoComplete="email" className="field" /></Field>
                <Field label={t({ en: "Treatment (optional)", zh: "选择服务（选填）" })}>
                  <select value={service} onChange={(e) => setService(e.target.value)} className="field">
                    <option value="">{t({ en: "Not sure yet", zh: "还不确定" })}</option>
                    {opts.map((o) => <option key={o.en} value={o.en}>{t(o)}</option>)}
                  </select>
                </Field>
                <Field label={t({ en: "Message (optional)", zh: "留言（选填）" })}><textarea name="message" rows={3} className="field resize-none" /></Field>
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <p className="text-[15px] text-slate">{t({ en: "Please don't include medical details here. We'll talk about them at your visit.", zh: "请勿在此填写病历细节，就诊时再详谈。" })}</p>
                <Magnetic strength={0.2}><button type="submit" disabled={state === "sending"} className="btn btn-cobalt w-full">{state === "sending" ? t({ en: "Sending…", zh: "发送中…" }) : t({ en: "Send request", zh: "提交预约" })}</button></Magnetic>
                {state === "error" && <p className="text-[15px] text-[#A3261B]" role="alert">{t({ en: "That didn't go through. Please call us instead.", zh: "发送失败，请直接致电。" })}</p>}
                <p className="text-center text-[15px] text-slate">{t({ en: "Or call", zh: "或直接拨打" })} <a href={FACTS.tel} className="ulink tnum text-cobalt">{FACTS.phone}</a></p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5 text-[15px] font-semibold text-ink">
      {label}
      {children}
    </label>
  );
}
