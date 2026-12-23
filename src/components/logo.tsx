import { useId, type CSSProperties } from "react";
import { SEAL_BLUE, SEAL_C, SEAL_CHARS, SEAL_GOLD, SEAL_RING, SEAL_VIEWBOX, WORD_BIG, WORD_EN, WORD_RULE, WORD_SMALL, WORD_VIEWBOX } from "@/lib/logo-paths";

// The client's seal (百醫堂 · 中 醫) as traced paths. Parts: blue disc, gold ring with the
// key-fret band, gold characters. Never redrawn: only coloured and animated.
export function Seal({ className = "", style, blue = SEAL_BLUE, gold = SEAL_GOLD, label }: { className?: string; style?: CSSProperties; blue?: string; gold?: string; label?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`seal ${className}`} style={style} viewBox={SEAL_VIEWBOX} xmlns="http://www.w3.org/2000/svg" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <clipPath id={`sc${id}`}><circle cx={SEAL_C.cx} cy={SEAL_C.cy} r={SEAL_C.r} /></clipPath>
      </defs>
      <circle className="disc" cx={SEAL_C.cx} cy={SEAL_C.cy} r={SEAL_C.r} fill={blue} />
      <g clipPath={`url(#sc${id})`}>
        <g className="ring" style={{ transformOrigin: `${SEAL_C.cx}px ${SEAL_C.cy}px` }}>
          <path d={SEAL_RING} fill={gold} fillRule="evenodd" />
        </g>
        <path className="chars" d={SEAL_CHARS} fill={gold} fillRule="evenodd" />
      </g>
    </svg>
  );
}

/** Just the ring (key-fret band), single colour: used as a motif. */
export function SealRing({ className = "", style }: { className?: string; style?: CSSProperties }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} style={style} viewBox={SEAL_VIEWBOX} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="currentColor">
      <defs>
        <clipPath id={`rc${id}`}><circle cx={SEAL_C.cx} cy={SEAL_C.cy} r={SEAL_C.r} /></clipPath>
        <mask id={`rm${id}`}><rect x="0" y="0" width="200" height="200" fill="#fff" /><circle cx={SEAL_C.cx} cy={SEAL_C.cy} r="51" fill="#000" /></mask>
      </defs>
      <g clipPath={`url(#rc${id})`} mask={`url(#rm${id})`}><path d={SEAL_RING} fillRule="evenodd" /></g>
    </svg>
  );
}

/** The calligraphy 百醫堂 from the client's wordmark file, single colour. */
export function BigChars({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 -1 144 47" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="currentColor">
      {WORD_BIG.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

/** Header lockup: the seal + the client's wordmark (百醫堂 中醫診所 / Yang's Health Therapeutic Clinic). */
export function Lockup({ className = "", color = "#154FCD" }: { className?: string; color?: string }) {
  return (
    <span className={`lk flex h-full items-center gap-3 ${className}`}>
      <Seal className="lk-seal h-full w-auto shrink-0" />
      <svg className="lk-word h-[82%] w-auto shrink-0 max-[400px]:hidden" viewBox={WORD_VIEWBOX} xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill={color}>
        {WORD_BIG.map((d, i) => <path key={i} className="wb" d={d} />)}
        <g className="ws">{WORD_SMALL.map((d, i) => <path key={i} d={d} />)}</g>
        <path className="wr" d={WORD_RULE} />
        <path className="we" d={WORD_EN} />
      </svg>
    </span>
  );
}
