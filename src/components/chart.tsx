import { useCallback, useEffect, useRef, useState } from "react";
import { ZONES } from "@/lib/facts";
import { useLang } from "@/lib/i18n";

// "The meridian chart" (經絡圖): an old-style back-view acupuncture chart drawn in cobalt line,
// like blue-and-white porcelain. The cursor is the practitioner's hand: the nearest point on the
// chart lights up, fine gold needles go in and tremble ("obtaining the qi"), and qi runs along that
// meridian. A click places a needle where you touch. Idle (and on phones) it moves from point to point.
// Each point is one of the problems the clinic says it treats (old About page); point names are the
// standard acupoint names.

const VB = { w: 400, h: 620 };

// Figure outline (back view, head to mid-thigh). One continuous-looking drawing in a few strokes.
const FIGURE = [
  // head + ears
  "M200 28 C224 28 241 48 241 78 C241 102 230 120 214 126 L186 126 C170 120 159 102 159 78 C159 48 176 28 200 28 Z",
  "M159 72 C152 70 150 86 158 94",
  "M241 72 C248 70 250 86 242 94",
  // neck, shoulders, arms, torso, legs — left half
  "M184 124 C185 136 182 146 176 152 C160 160 130 164 112 176 C98 186 94 206 92 232 C90 262 88 292 86 318 C84 352 82 392 80 432 C79 446 80 456 84 466",
  "M104 466 C106 446 108 420 112 392 C116 362 118 338 122 318 C126 296 128 266 130 242",
  "M130 242 C134 286 140 330 140 362 C140 392 128 414 124 440 C120 470 122 520 128 566 C130 590 132 606 134 620",
  "M192 506 C190 546 188 586 186 620",
  // right half (mirror)
  "M216 124 C215 136 218 146 224 152 C240 160 270 164 288 176 C302 186 306 206 308 232 C310 262 312 292 314 318 C316 352 318 392 320 432 C321 446 320 456 316 466",
  "M296 466 C294 446 292 420 288 392 C284 362 282 338 278 318 C274 296 272 266 270 242",
  "M270 242 C266 286 260 330 260 362 C260 392 272 414 276 440 C280 470 278 520 272 566 C270 590 268 606 266 620",
  "M208 506 C210 546 212 586 214 620",
  // hands
  "M84 466 C82 478 86 488 94 490 C102 490 106 478 104 466",
  "M316 466 C318 478 314 488 306 490 C298 490 294 478 296 466",
];
// Anatomy hints: scapulae, iliac crest, gluteal folds.
const DETAIL = [
  "M150 196 C140 222 144 254 160 268 C172 256 178 226 176 200",
  "M250 196 C260 222 256 254 240 268 C228 256 222 226 224 200",
  "M146 404 C166 394 184 396 196 406",
  "M254 404 C234 394 216 396 204 406",
  "M200 430 L200 470 C186 488 164 496 140 494",
  "M200 470 C214 488 236 496 260 494",
];
// Meridians (dotted). Points sit on them.
const MERIDIANS: Record<string, string> = {
  gv: "M200 30 L200 470",
  blL: "M178 132 C178 220 178 320 178 420 C178 470 172 520 164 612",
  blR: "M222 132 C222 220 222 320 222 420 C222 470 228 520 236 612",
  gbL: "M176 44 C158 70 164 100 182 114 C168 136 152 152 150 160 C136 220 138 320 142 400 C146 440 150 460 150 470 C146 520 140 570 138 612",
  gbR: "M224 44 C242 70 236 100 218 114 C232 136 248 152 250 160 C264 220 262 320 258 400 C254 440 250 460 250 470 C254 520 260 570 262 612",
  siL: "M100 470 C104 420 110 360 118 300 C124 262 140 236 160 225 C170 200 180 168 190 140",
  siR: "M300 470 C296 420 290 360 282 300 C276 262 260 236 240 225 C230 200 220 168 210 140",
  liL: "M88 470 C86 420 86 360 90 320 C96 260 100 210 118 184 C140 168 168 150 190 136",
  liR: "M312 470 C314 420 314 360 310 320 C304 260 300 210 282 184 C260 168 232 150 210 136",
};
// Points per zone (same order as ZONES) + which meridians carry the qi for that zone.
const POINTS: { pts: [number, number][]; m: string[] }[] = [
  { pts: [[182, 112], [218, 112]], m: ["gbL", "gbR"] }, // 风池 head
  { pts: [[200, 148]], m: ["gv"] }, // 大椎 neck
  { pts: [[150, 160], [250, 160]], m: ["gbL", "gbR"] }, // 肩井 shoulder
  { pts: [[160, 225], [240, 225]], m: ["siL", "siR"] }, // 天宗 scapula / TOS
  { pts: [[178, 362], [222, 362]], m: ["blL", "blR", "gv"] }, // 肾俞 lower back
  { pts: [[150, 470], [250, 470]], m: ["gbL", "gbR"] }, // 环跳 hip
  { pts: [[90, 320], [310, 320]], m: ["liL", "liR"] }, // 曲池 elbow
];
// Small resting dots along the meridians (decoration, like an old chart).
const DOTS: [number, number][] = [
  [200, 30], [200, 70], [200, 190], [200, 230], [200, 270], [200, 310], [200, 400], [200, 440],
  [178, 180], [178, 230], [178, 280], [178, 320], [178, 410], [222, 180], [222, 230], [222, 280], [222, 320], [222, 410],
  [168, 540], [232, 540], [142, 330], [258, 330], [112, 400], [288, 400], [96, 250], [304, 250],
];

type Needle = { x: number; y: number; t0: number; own?: boolean };

export function MeridianChart({ className = "", zone, onZone, mode = "live" }: { className?: string; zone: number; onZone: (i: number) => void; mode?: "live" | "lost" }) {
  const { lang } = useLang();
  const svg = useRef<SVGSVGElement>(null);
  const touch = useRef<SVGCircleElement>(null);
  const needlesG = useRef<SVGGElement>(null);
  const [placed, setPlaced] = useState<Needle[]>([]);
  const zoneT0 = useRef(0);
  const last = useRef(-1);
  const reduce = useRef(false);

  useEffect(() => { reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches; }, []);
  useEffect(() => { zoneT0.current = performance.now(); }, [zone]);

  // Needles tremble after they go in (damped), then settle. Done by hand on the <g> transforms.
  useEffect(() => {
    if (mode === "lost") return;
    let raf = 0;
    const tick = (now: number) => {
      const g = needlesG.current;
      if (g && !reduce.current) {
        g.querySelectorAll<SVGGElement>("[data-n]").forEach((n) => {
          const t0 = Number(n.dataset.t0 || zoneT0.current);
          const t = (now - t0) / 1000;
          const amp = 9 * Math.exp(-t * 2.2) + 0.6;
          const a = Math.sin(t * 15 + Number(n.dataset.ph || 0)) * amp;
          const ins = Math.min(1, t / 0.35);
          const depth = (1 - (1 - ins) * (1 - ins)) * 9;
          n.setAttribute("transform", `translate(${n.dataset.x} ${Number(n.dataset.y) + 9 - depth}) rotate(${a.toFixed(2)})`);
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  const toSvg = useCallback((cx: number, cy: number) => {
    const s = svg.current; if (!s) return null;
    const m = s.getScreenCTM(); if (!m) return null;
    const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  }, []);

  // Track the pointer over the whole hero (the chart's parent area), not only the figure.
  useEffect(() => {
    if (mode === "lost") return;
    const host = svg.current?.closest<HTMLElement>("[data-chart-host]");
    if (!host || !matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const p = toSvg(e.clientX, e.clientY); if (!p) return;
      const tc = touch.current;
      if (tc) { tc.setAttribute("cx", String(p.x)); tc.setAttribute("cy", String(p.y)); tc.style.opacity = p.x > -40 && p.x < VB.w + 40 && p.y > 0 && p.y < VB.h ? "1" : "0"; }
      if (p.x < -60 || p.x > VB.w + 60) return; // far from the chart: leave the idle tour alone
      let best = 0, bd = Infinity;
      POINTS.forEach((z, i) => z.pts.forEach(([x, y]) => { const d = Math.hypot(x - p.x, y - p.y); if (d < bd) { bd = d; best = i; } }));
      if (best !== last.current) { last.current = best; onZone(best); }
    };
    const leave = () => { if (touch.current) touch.current.style.opacity = "0"; last.current = -1; };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => { host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, [mode, onZone, toSvg]);

  const click = (e: React.PointerEvent) => {
    if (mode === "lost") return;
    const p = toSvg(e.clientX, e.clientY); if (!p) return;
    setPlaced((a) => [...a.slice(-5), { x: p.x, y: p.y, t0: performance.now(), own: true }]);
  };

  const active = POINTS[zone] ?? POINTS[0];
  const z = ZONES[zone] ?? ZONES[0];
  const lit = new Set(active.m);

  return (
    <svg ref={svg} className={`chart ${mode === "lost" ? "chart-lost" : ""} ${className}`} viewBox={`-20 0 ${VB.w + 40} ${VB.h}`} preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" onPointerDown={click}>
      <defs>
        <radialGradient id="touch"><stop offset="0" stopColor="#154FCD" stopOpacity=".16" /><stop offset="1" stopColor="#154FCD" stopOpacity="0" /></radialGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#E9D27C" stopOpacity=".95" /><stop offset=".5" stopColor="#E9D27C" stopOpacity=".35" /><stop offset="1" stopColor="#E9D27C" stopOpacity="0" /></radialGradient>
      </defs>
      <circle ref={touch} className="ch-touch" r="64" cx="-200" cy="-200" fill="url(#touch)" />
      <g className="ch-fig" fill="none" stroke="#12307A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {FIGURE.map((d, i) => <path key={i} d={d} pathLength={1} style={{ animationDelay: `${0.15 + i * 0.07}s` }} />)}
      </g>
      <g className="ch-det" fill="none" stroke="#12307A" strokeWidth="1" strokeLinecap="round" opacity=".42">
        {DETAIL.map((d, i) => <path key={i} d={d} />)}
        <path d="M200 132 L200 430" strokeDasharray="2 7" strokeWidth="2.2" />
      </g>
      <g className="ch-mer" fill="none" strokeLinecap="round">
        {Object.entries(MERIDIANS).map(([k, d]) => (
          <g key={k}>
            <path d={d} stroke="#154FCD" strokeWidth="1" strokeDasharray="1 5" opacity=".5" />
            {mode === "live" && lit.has(k) && <path key={`${k}-${zone}`} className="ch-qi" d={d} pathLength={100} stroke="#C99A1E" strokeWidth="2.4" strokeDasharray="14 86" />}
          </g>
        ))}
      </g>
      <g className="ch-dots" fill="#154FCD" opacity=".55">
        {DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2" />)}
      </g>
      <g className="ch-pts">
        {POINTS.map((p, i) => p.pts.map(([x, y], j) => (
          <g key={`${i}-${j}`}>
            {i === zone && mode === "live" && <circle cx={x} cy={y} r="20" fill="url(#glow)" className="ch-pulse" />}
            <circle cx={x} cy={y} r={i === zone ? 4.2 : 3.2} fill={i === zone && mode === "live" ? "#C99A1E" : "#fff"} stroke="#12307A" strokeWidth="1.3" />
          </g>
        )))}
      </g>
      {mode === "live" && (
        <g ref={needlesG} className="ch-needles">
          {active.pts.map(([x, y], j) => (
            <g key={`${zone}-${j}`} data-n data-x={x} data-y={y} data-ph={j * 1.7} data-t0={0} transform={`translate(${x} ${y})`}>
              <Needle />
            </g>
          ))}
          {placed.map((n, i) => (
            <g key={`p${n.t0}-${i}`} data-n data-x={n.x} data-y={n.y} data-ph={i} data-t0={n.t0} transform={`translate(${n.x} ${n.y})`}>
              <circle r="10" fill="none" stroke="#C99A1E" strokeWidth="1" className="ch-ripple" />
              <Needle />
            </g>
          ))}
        </g>
      )}
      {mode === "live" && (
        <g className="ch-label" key={`l${zone}`}>
          {(() => {
            const [x, y] = active.pts[active.pts.length - 1];
            const right = x >= 200;
            const lx = right ? Math.min(x + 40, VB.w - 4) : Math.max(x - 40, 4);
            return (
              <>
                <line x1={x + (right ? 6 : -6)} y1={y} x2={lx} y2={y - 22} stroke="#12307A" strokeWidth=".8" />
                <text x={lx} y={y - 28} textAnchor={right ? "start" : "end"} className="ch-zh" fill="#0E1F4D">{z.pt.zh}</text>
                <text x={lx} y={y - 12 + (lang === "zh" ? 0 : 0)} dy="-0" textAnchor={right ? "start" : "end"} className="ch-py" fill="#3A4766" transform={`translate(0 ${-0})`}>{z.pt.py}</text>
              </>
            );
          })()}
        </g>
      )}
      {mode === "lost" && (
        <g transform="translate(200 300)">
          <circle r="26" fill="none" stroke="#C99A1E" strokeDasharray="3 5" strokeWidth="1.4" />
          <g transform="rotate(32)"><Needle /></g>
        </g>
      )}
    </svg>
  );
}

// A fine acupuncture needle standing out of the skin: gold handle coil, steel shaft.
function Needle() {
  return (
    <g>
      <line x1="0" y1="0" x2="0" y2="-30" stroke="#5B6B86" strokeWidth="1.1" />
      <rect x="-1.9" y="-50" width="3.8" height="20" rx="1.2" fill="#C99A1E" />
      <g stroke="#8A6A12" strokeWidth=".7">{[-46, -42, -38, -34].map((y) => <line key={y} x1="-1.9" x2="1.9" y1={y} y2={y + 1.6} />)}</g>
      <circle cy="-52" r="2.4" fill="#C99A1E" />
    </g>
  );
}

/** Zone index tour: cycles every few seconds unless the pointer is driving. */
export function useZoneTour(n: number, ms = 2600) {
  const [zone, setZone] = useState(1);
  const driven = useRef(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (performance.now() - driven.current > 4000) setZone((z) => (z + 1) % n); }, ms);
    return () => clearInterval(id);
  }, [n, ms]);
  const drive = useCallback((i: number) => { driven.current = performance.now(); setZone(i); }, []);
  return { zone, setZone: drive };
}
