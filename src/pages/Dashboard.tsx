import type { ReactElement } from "react";
import { useDashboard, useOperaciones } from "../api/hooks";
import { BarChart, DonutChart, Sparkline } from "../components/Charts";
import { IconCalendarClock, IconDownload, IconLayers, IconPercent, IconPlus, IconTrendDown, IconTrendUp, IconWallet } from "../components/Icons";
import { Badge, Button, Card } from "../components/ui/UI";
import { fmtFecha, fmtUSD, fmtUSDk, TIPO_COLOR, tipoTone } from "../lib/format";
import type { NavKey } from "../components/layout/Layout";

interface KpiProps {
  icon: (p: { size?: number; className?: string }) => ReactElement;
  label: string;
  value: string | number;
  delta: string;
  up: boolean;
  spark: number[];
  color: string;
}

function KpiCard({ icon: IconC, label, value, delta, up, spark, color }: KpiProps) {
  return (
    <Card hover className="group relative overflow-hidden p-5">
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-[0.07] blur-2xl transition-opacity duration-300 group-hover:opacity-[0.14]" style={{ background: color }} />
      <div className="flex items-start justify-between">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-bg/50" style={{ color }}>
          <IconC size={19} />
        </div>
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-medium ${up ? "bg-emerald-500/12 text-emerald-300" : "bg-rose-500/12 text-rose-300"}`}>
          {up ? <IconTrendUp size={13} /> : <IconTrendDown size={13} />}{delta}
        </span>
      </div>
      <div className="mt-4 flex items-end justify-between gap-2">
        <div>
          <div className="font-mono text-[26px] font-semibold leading-none tracking-tight text-text tabular-nums">{value}</div>
          <div className="mt-2 text-[13px] text-muted">{label}</div>
        </div>
        <div className="mb-0.5"><Sparkline data={spark} color={color} /></div>
      </div>
    </Card>
  );
}

export function Dashboard({ onNuevaOp, onNav }: { onNuevaOp: () => void; onNav: (k: NavKey) => void }) {
  const { data: stats, isLoading } = useDashboard();
  const { data: operaciones = [] } = useOperaciones();

  if (isLoading || !stats) {
    return <div className="grid h-64 place-items-center text-muted">Cargando datos del portafolio…</div>;
  }

  const ultimas = operaciones.slice(0, 5);
  const sparkTotals = stats.serieMensual.map(s => s.total);
  const sparkAprob = stats.serieMensual.map(s => s.aprobadas);

  const donutData = stats.porTipo.map(t => ({
    label: t.tipo,
    value: t.cantidad,
    color: TIPO_COLOR[t.tipo] || "#6366F1",
  }));

  const fechaHoy = fmtFecha(new Date().toISOString().slice(0, 10));

  return (
    <div className="mx-auto max-w-[1320px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-semibold tracking-tight text-text">Buen día, Valeria 👋</h1>
          <p className="mt-1 text-sm text-muted">Resumen del portafolio de crédito · {fechaHoy}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" icon={IconDownload}>Exportar</Button>
          <Button icon={IconPlus} onClick={onNuevaOp}>Nueva operación</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard icon={IconLayers} label="Total operaciones" value={stats.totalOperaciones} delta="+8.2%" up spark={sparkTotals.length ? sparkTotals : [1,2,3,4,5]} color="#8B5CF6" />
        <KpiCard icon={IconWallet} label="Monto total" value={fmtUSDk(stats.montoTotal)} delta="+12.4%" up spark={sparkAprob.length ? sparkAprob.map((v,i) => v + i) : [1,2,3,4,5]} color="#10B981" />
        <KpiCard icon={IconPercent} label="% de aprobación" value={stats.porcentajeAprobacion + "%"} delta="−2.1%" up={false} spark={stats.serieMensual.map(s => s.total ? Math.round((s.aprobadas/s.total)*100) : 0)} color="#6366F1" />
        <KpiCard icon={IconCalendarClock} label="Operaciones del mes" value={stats.operacionesMesActual} delta="+5.0%" up spark={sparkTotals.slice(-6).length ? sparkTotals.slice(-6) : [1,2,3]} color="#F59E0B" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-semibold text-text">Número de operaciones por mes</h3>
              <p className="mt-0.5 text-[13px] text-muted">Últimos 10 meses · aprobadas vs. otras</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-[12px] text-muted"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" />Aprobadas</span>
              <span className="flex items-center gap-1.5 text-[12px] text-muted"><span className="h-2.5 w-2.5 rounded-sm bg-amber-400" />Otras</span>
            </div>
          </div>
          <BarChart data={stats.serieMensual} />
        </Card>

        <Card className="p-6">
          <h3 className="text-[15px] font-semibold text-text">Distribución por tipo</h3>
          <p className="mt-0.5 text-[13px] text-muted">Composición del portafolio</p>
          <div className="mt-6 flex justify-center">
            <DonutChart data={donutData} />
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h3 className="text-[15px] font-semibold text-text">Últimas operaciones registradas</h3>
            <p className="mt-0.5 text-[13px] text-muted">Las 5 más recientes</p>
          </div>
          <button onClick={() => onNav("operaciones")} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accentLight transition-colors hover:text-accent">
            Ver todas →
          </button>
        </div>
        <div className="divide-y divide-border border-t border-border">
          {ultimas.map(o => {
            const tone = o.estadoCodigo === "APR" ? "success" : o.estadoCodigo === "REC" ? "danger" : o.estadoCodigo === "REV" ? "indigo" : "warning";
            return (
              <div key={o.operacionID} className="flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-white/[0.02]">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-bg/60 text-[12px] font-semibold text-muted ring-1 ring-border">
                  {o.nombre.trim().split(" ").map(p => p[0]).slice(0, 2).join("")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-text">{o.nombre.trim()}</div>
                  <div className="font-mono text-[12px] text-muted">{o.identificacion}</div>
                </div>
                <Badge tone={tipoTone(o.tipoCreditoNombre)} className="hidden sm:inline-flex">{o.tipoCreditoNombre}</Badge>
                <div className="hidden w-28 text-right md:block">
                  <div className="font-mono text-sm font-medium text-text tabular-nums">{fmtUSD(o.monto)}</div>
                  <div className="text-[11px] text-muted">{fmtFecha(o.fechaInicio)}</div>
                </div>
                <Badge tone={tone} dot className="w-[112px] justify-center">{o.estadoNombre}</Badge>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
