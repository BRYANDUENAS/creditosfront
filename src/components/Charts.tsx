import { useState } from "react";

export function Sparkline({ data, color = "#8B5CF6", w = 96, h = 32 }: { data: number[]; color?: string; w?: number; h?: number }) {
  if (!data.length) return null;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1 || 1)) * w;
    const y = h - 3 - ((d - min) / range) * (h - 6);
    return [x, y] as const;
  });
  const line = pts.map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = line + ` L ${w} ${h} L 0 ${h} Z`;
  const gid = "spark-" + color.replace("#", "");
  const last = pts[pts.length - 1];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="2.6" fill={color} />
    </svg>
  );
}

export interface BarDatum { mes: string; aprobadas: number; otras: number; total: number }

export function BarChart({ data, height = 280 }: { data: BarDatum[]; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map(d => d.total), 1);
  const niceMax = Math.max(4, Math.ceil(max / 4) * 4);
  const ticks = [0, niceMax * 0.25, niceMax * 0.5, niceMax * 0.75, niceMax];
  const plotH = height - 36;
  return (
    <div className="relative w-full" style={{ height }}>
      <div className="absolute inset-0" style={{ bottom: 28 }}>
        {ticks.slice().reverse().map((t, i) => (
          <div key={i} className="absolute left-0 right-0 flex items-center gap-2" style={{ top: `${(i / 4) * plotH}px` }}>
            <span className="w-6 shrink-0 text-right font-mono text-[10px] text-muted/60">{Math.round(t)}</span>
            <div className="h-px flex-1 bg-border/60" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-end gap-2 pl-8" style={{ bottom: 0 }}>
        {data.map((d, i) => {
          const aprH = (d.aprobadas / niceMax) * plotH;
          const penH = (d.otras / niceMax) * plotH;
          const isHover = hover === i;
          return (
            <div key={i} className="group relative flex flex-1 flex-col items-center justify-end"
              style={{ height: plotH }}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              {isHover && (
                <div className="absolute -top-2 z-10 -translate-y-full rounded-lg border border-border bg-surfaceHi px-3 py-2 text-center shadow-xl shadow-black/40 backdrop-blur-md animate-pop whitespace-nowrap">
                  <div className="text-[11px] font-medium text-text">{d.mes}</div>
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted"><span className="h-2 w-2 rounded-full bg-emerald-400" />{d.aprobadas} aprobadas</div>
                  <div className="flex items-center gap-1.5 text-[11px] text-muted"><span className="h-2 w-2 rounded-full bg-amber-400" />{d.otras} otras</div>
                </div>
              )}
              <div className="flex w-full max-w-[34px] flex-col-reverse overflow-hidden rounded-md transition-all duration-200" style={{ filter: isHover ? "brightness(1.15)" : "none" }}>
                <div style={{ height: aprH }} className="w-full bg-[linear-gradient(180deg,#34D399,#10B981)]" />
                <div style={{ height: penH }} className="w-full bg-[linear-gradient(180deg,#FBBF24,#F59E0B)]" />
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex gap-2 pl-8">
        {data.map((d, i) => (<div key={i} className="flex-1 text-center font-mono text-[10px] text-muted/70">{d.mes}</div>))}
      </div>
    </div>
  );
}

export interface DonutDatum { label: string; value: number; color: string }

export function DonutChart({ data, size = 200, thickness = 26 }: { data: DonutDatum[]; size?: number; thickness?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = Math.max(1, data.reduce((s, d) => s + d.value, 0));
  const r = (size - thickness) / 2;
  const cx = size / 2, cy = size / 2;
  const circ = 2 * Math.PI * r;
  let off = 0;
  const segs = data.map(d => {
    const frac = d.value / total;
    const seg = { ...d, frac, dash: frac * circ, offset: off };
    off += frac * circ;
    return seg;
  });
  const hov = hover != null ? segs[hover] : null;
  return (
    <div className="flex items-center gap-6">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--track)" strokeWidth={thickness} />
          {segs.map((s, i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color}
              strokeWidth={hover === i ? thickness + 4 : thickness}
              strokeDasharray={`${s.dash} ${circ - s.dash}`} strokeDashoffset={-s.offset}
              className="transition-all duration-200 cursor-pointer"
              style={{ opacity: hover == null || hover === i ? 1 : 0.4 }}
              onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-2xl font-semibold text-text tabular-nums">{hov ? hov.value : total}</span>
          <span className="mt-0.5 text-[11px] text-muted">{hov ? hov.label : "operaciones"}</span>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        {segs.map((s, i) => (
          <button key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
            className="group flex items-center gap-2.5 text-left transition-opacity"
            style={{ opacity: hover == null || hover === i ? 1 : 0.5 }}>
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
            <span className="text-[13px] text-muted group-hover:text-text transition-colors">{s.label}</span>
            <span className="ml-auto font-mono text-[13px] text-text tabular-nums">{Math.round(s.frac * 100)}%</span>
          </button>
        ))}
      </div>
    </div>
  );
}
