import { Link } from "@tanstack/react-router";
import { MeridianChart } from "@/components/chart";
import { FACTS } from "@/lib/facts";
import { useLang } from "@/lib/i18n";

// 404: the chart with no point marked, one needle waiting where nothing is.
export function NotFound() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-porcelain">
      <div className="glaze absolute inset-0" aria-hidden="true" />
      <div className="absolute right-[2%] top-0 h-full w-[46%] opacity-60 max-md:right-[-18%] max-md:w-[80%] max-md:opacity-20">
        <MeridianChart zone={0} onZone={() => {}} mode="lost" className="h-full w-full" />
      </div>
      <div className="wrap relative flex min-h-[560px] flex-col justify-center py-16 md:w-[54%] md:max-w-none md:mx-0 lg:pl-[max(48px,calc((100vw-1280px)/2+48px))]">
        <p className="label text-cobalt">{t({ en: "Error 404", zh: "错误 404" })}</p>
        <h1 className="mt-4 max-w-[13ch] text-[44px] md:text-[64px] [[data-lang=zh]_&]:text-[36px] md:[[data-lang=zh]_&]:text-[52px]">{t({ en: "This point isn't on the chart.", zh: "经络图上没有这个穴位。" })}</h1>
        <p className="mt-5 max-w-[44ch] text-[18px] text-slate">{t({ en: "The page you were looking for isn't here. Head back to the homepage, or call us.", zh: "您要找的页面不存在。请回到首页，或直接致电。" })}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-cobalt">{t({ en: "Back to the homepage", zh: "回到首页" })}</Link>
          <a href={FACTS.tel} className="btn btn-line tnum">{FACTS.phone}</a>
        </div>
      </div>
    </section>
  );
}
