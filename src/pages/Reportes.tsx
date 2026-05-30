import { useDashboard, useOperaciones } from "../api/hooks";
import { BarChart } from "../components/Charts";
import { IconDownload } from "../components/Icons";
import { Badge, Button, Card, Segmented } from "../components/ui/UI";
import { fmtUSD, fmtUSDk, TIPO_COLOR, tipoTone } from "../lib/format";

interface MiniProps { label: string; value: string | number; sub?: string; color?: string }
function MiniStat({ label, value, sub, color }: MiniProps) {
  return (
    <Card className="p-5">
      <div className="text-[13px] text-muted">{label}</div>
      <div className="mt-2 font-mono text-2xl font-semibold tracking-tight text-text tabular-nums" style={{ color }}>{value}</div>
      {sub && <div className="mt-1 text-[12px] text-muted/80">{sub}</div>}
    </Card>
  );
}

export function Reportes() {
  const { data: stats } = useDashboard();
  const { data: operaciones = [] } = useOperaciones();
  if (!stats) return <div className="grid h-64 place-items-center text-muted">Cargando reportes…</div>;

  const aprobadas = operaciones.filter(o => o.estadoCodigo === "APR");
  const montoTotal = aprobadas.reduce((s, o) => s + o.monto, 0);
  const ticketProm = montoTotal / Math.max(1, aprobadas.length);

  const porTipo = stats.porTipo.map(p => {
    const arr = operaciones.filter(o => o.tipoCreditoNombre === p.tipo);
    const ap = arr.filter(o => o.estadoCodigo === "APR").length;
    const pct = arr.length ? Math.round((ap / arr.length) * 100) : 0;
    return { t: p.tipo, count: p.cantidad, monto: p.monto, ticket: arr.length ? p.monto / arr.length : 0, pct };
  });
  const maxMonto = Math.max(...porTipo.map(p => p.monto), 1);

  return (
    <div className="mx-auto max-w-[1320px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-semibold tracking-tight text-text">Reportes</h1>
          <p className="mt-1 text-sm text-muted">Análisis del desempeño de colocación</p>
        </div>
        <div className="flex gap-2">
          <Segmented value="2026" onChange={() => {}} options={["2025", "2026", "12m"]} />
          <Button variant="outline" icon={IconDownload}>Exportar PDF</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MiniStat label="Monto colocado" value={fmtUSDk(montoTotal)} sub="acumulado aprobado" />
        <MiniStat label="Ticket promedio" value={fmtUSDk(ticketProm)} sub="por operación aprobada" color="#8B5CF6" />
        <MiniStat label="Operaciones" value={stats.totalOperaciones} sub="en el periodo" />
        <MiniStat label="Tasa de aprobación" value={stats.porcentajeAprobacion + "%"} sub="global" color="#10B981" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-[15px] font-semibold text-text">Volumen mensual de operaciones</h3>
          <p className="mt-0.5 text-[13px] text-muted">Aprobadas vs. otras</p>
          <div className="mt-6"><BarChart data={stats.serieMensual} height={300} /></div>
        </Card>

        <Card className="p-6">
          <h3 className="text-[15px] font-semibold text-text">Colocación por tipo</h3>
          <p className="mt-0.5 text-[13px] text-muted">Monto total por segmento</p>
          <div className="mt-6 space-y-5">
            {porTipo.map(p => {
              const color = TIPO_COLOR[p.t] || "#6366F1";
              return (
                <div key={p.t}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2 text-text"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />{p.t}</span>
                    <span className="font-mono text-text tabular-nums">{fmtUSDk(p.monto)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-bg/60">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(p.monto / maxMonto) * 100}%`, background: `linear-gradient(90deg,${color},${color}99)` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="px-6 py-4"><h3 className="text-[15px] font-semibold text-text">Desglose por tipo de crédito</h3></div>
        <div className="overflow-x-auto border-t border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg/30 text-[12px] font-semibold uppercase tracking-wider text-muted">
                <th className="px-6 py-3 text-left">Tipo</th>
                <th className="px-6 py-3 text-right">Operaciones</th>
                <th className="px-6 py-3 text-right">Monto total</th>
                <th className="px-6 py-3 text-right">Ticket promedio</th>
                <th className="px-6 py-3 text-right">% aprobación</th>
              </tr>
            </thead>
            <tbody>
              {porTipo.map(p => (
                <tr key={p.t} className="border-b border-border/60 last:border-0 transition-colors hover:bg-white/[0.02]">
                  <td className="px-6 py-3.5"><Badge tone={tipoTone(p.t)}>{p.t}</Badge></td>
                  <td className="px-6 py-3.5 text-right font-mono text-sm text-text tabular-nums">{p.count}</td>
                  <td className="px-6 py-3.5 text-right font-mono text-sm text-text tabular-nums">{fmtUSD(p.monto)}</td>
                  <td className="px-6 py-3.5 text-right font-mono text-sm text-muted tabular-nums">{fmtUSD(Math.round(p.ticket))}</td>
                  <td className="px-6 py-3.5 text-right">
                    <span className="font-mono text-sm tabular-nums" style={{ color: p.pct >= 70 ? "#34D399" : p.pct >= 50 ? "#FBBF24" : "#FB7185" }}>{p.pct}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function Configuracion({ theme, toggleTheme }: { theme: "dark" | "light"; toggleTheme: () => void }) {
  return (
    <div className="mx-auto max-w-[820px] space-y-6">
      <div>
        <h1 className="text-[26px] font-semibold tracking-tight text-text">Configuración</h1>
        <p className="mt-1 text-sm text-muted">Preferencias de la aplicación</p>
      </div>
      <Card className="p-6">
        <h3 className="mb-1 text-[15px] font-semibold text-text">Apariencia</h3>
        <p className="text-[13px] text-muted">Tema actual: <span className="text-text">{theme === "dark" ? "Oscuro" : "Claro"}</span></p>
        <div className="mt-4">
          <Segmented value={theme} onChange={v => { if (v !== theme) toggleTheme(); }} options={[{ value: "dark", label: "Oscuro" }, { value: "light", label: "Claro" }]} />
        </div>
      </Card>
      <Card className="p-6">
        <h3 className="mb-1 text-[15px] font-semibold text-text">Endpoints</h3>
        <p className="text-[13px] text-muted">Conexión actual al backend</p>
        <div className="mt-3 rounded-lg border border-border bg-bg/40 px-4 py-3 font-mono text-[13px] text-text">
          {import.meta.env.VITE_API_URL || "http://localhost:5080"}
        </div>
      </Card>
    </div>
  );
}
