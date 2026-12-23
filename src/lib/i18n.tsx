import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { T } from "@/lib/facts";

// English first (as the old preview); 中文 (Simplified, as the old preview) on the same URL.
export type Lang = "en" | "zh";
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (x: T) => string }>({
  lang: "en",
  setLang: () => {},
  t: (x) => x.en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("yh-lang") === "zh") set("zh"); } catch { /* private mode */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.documentElement.dataset.lang = lang;
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    set(l);
    try { localStorage.setItem("yh-lang", l); } catch { /* ignore */ }
  }, []);
  const t = useCallback((x: T) => (lang === "zh" ? x.zh : x.en), [lang]);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
