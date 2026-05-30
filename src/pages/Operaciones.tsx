import { useMemo, useState } from "react";
import { useEstados, useOperaciones, useTiposCredito } from "../api/hooks";
import { IconCalendar, IconCalendarClock, IconChevronDown, IconChevronLeft, IconChevronRight, IconClose, IconPencil, IconPlus, IconSearch, IconTrash } from "../components/Icons";
import { Badge, Button, Card, Segmented, Select } from "../components/ui/UI";
import { fmtFecha, fmtUSD, tipoTone } from "../lib/format";
import type { Operacion } from "../types";

const PAGE_SIZE = 9;

type SortCol = "identificacion" | "nombre" | "tipoCreditoNombre" | "monto" | "fechaInicio" | "plazoMeses" | "estadoCodigo";

function SortHeader({ label, col, sort, setSort, align = "left" }: { label: string; col: SortCol; sort: { col: SortCol; dir: "asc" | "desc" }; setSort: (s: { col: SortCol; dir: "asc" | "desc" }) => void; align?: "left" | "right" }) {
  const active = sort.col === col;
  return (
    <th className={`px-4 py-3 ${align === "right" ? "text-right" : "text-left"}`}>
      <button onClick={() => setSort({ col, dir: sort.col === col && sort.dir === "asc" ? "desc" : "asc" })}
        className={`inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-wider transition-colors ${active ? "text-text" : "text-muted hover:text-text"} ${align === "right" ? "flex-row-reverse" : ""}`}>
        {label}
        <IconChevronDown size={13} className={`transition-transform duration-200 ${active && sort.dir === "asc" ? "rotate-180" : ""} ${active ? "opacity-100" : "opacity-30"}`} />
      </button>
    </th>
  );
}

function estadoTone(codigo: string): "success" | "warning" | "danger" | "indigo" {
  if (codigo === "APR") return "success";
  if (codigo === "REC") return "danger";
  if (codigo === "REV") return "indigo";
  return "warning";
}

export function Operaciones({ onNueva, onEditar, onEliminar }: { onNueva: () => void; onEditar: (o: Operacion) => void; onEliminar: (o: Operacion) => void }) {
  const { data: operaciones = [], isLoading } = useOperaciones();
  const { data: tipos = [] } = useTiposCredito();
  const { data: estados = [] } = useEstados();

  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState("todos");
  const [estado, setEstado] = useState("todos");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<{ col: SortCol; dir: "asc" | "desc" }>({ col: "fechaInicio", dir: "desc" });

  const filtered = useMemo(() => {
    let r = operaciones.filter(o => {
      if (q) {
        const s = q.toLowerCase();
        if (!o.nombre.toLowerCase().includes(s) && !o.identificacion.includes(s)) return false;
      }
      if (tipo !== "todos" && o.tipoCreditoCodigo !== tipo) return false;
      if (estado !== "todos" && o.estadoCodigo !== estado) return false;
      if (desde && o.fechaInicio.slice(0, 10) < desde) return false;
      if (hasta && o.fechaInicio.slice(0, 10) > hasta) return false;
      return true;
    });
    const dir = sort.dir === "asc" ? 1 : -1;
    r = [...r].sort((a, b) => {
      const va = (a as any)[sort.col];
      const vb = (b as any)[sort.col];
      if (typeof va === "string") return va.localeCompare(vb) * dir;
      return (va - vb) * dir;
    });
    return r;
  }, [operaciones, q, tipo, estado, desde, hasta, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const curPage = Math.min(page, pageCount);
  const rows = filtered.slice((curPage - 1) * PAGE_SIZE, curPage * PAGE_SIZE);
  const hasFilters = q || tipo !== "todos" || estado !== "todos" || desde || hasta;

  const reset = () => { setQ(""); setTipo("todos"); setEstado("todos"); setDesde(""); setHasta(""); setPage(1); };

  return (
    <div className="mx-auto max-w-[1320px] space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-semibold tracking-tight text-text">Operaciones de crédito</h1>
          <p className="mt-1 text-sm text-muted">
            <span className="font-mono text-text">{filtered.length}</span> operaciones {hasFilters && "filtradas"} de {operaciones.length} totales
          </p>
        </div>
        <Button icon={IconPlus} onClick={onNueva}>Nueva operación</Button>
      </div>

      <Card className="p-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[220px] flex-1">
            <IconSearch size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={e => { setQ(e.target.value); setPage(1); }}
              placeholder="Buscar por identificación o nombre…"
              className="h-10 w-full rounded-lg border border-border bg-bg/60 pl-9 pr-3 text-sm text-text placeholder:text-muted/60 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30" />
          </div>
          <Select className="w-[200px]" value={tipo} onChange={v => { setTipo(v); setPage(1); }}
            options={[{ value: "todos", label: "Todos los tipos" }, ...tipos.map(t => ({ value: t.codigo, label: t.nombre }))]} />
          <Segmented value={estado} onChange={v => { setEstado(v); setPage(1); }}
            options={[{ value: "todos", label: "Todos" }, ...estados.map(e => ({ value: e.codigo, label: e.nombre }))]} />
          <div className="flex items-center gap-2 rounded-lg border border-border bg-bg/60 px-2.5 h-10">
            <IconCalendar size={15} className="text-muted" />
            <input type="date" value={desde} onChange={e => { setDesde(e.target.value); setPage(1); }} className="bg-transparent text-[13px] text-text focus:outline-none" />
            <span className="text-muted/50">→</span>
            <input type="date" value={hasta} onChange={e => { setHasta(e.target.value); setPage(1); }} className="bg-transparent text-[13px] text-text focus:outline-none" />
          </div>
          {hasFilters && <Button variant="ghost" size="sm" icon={IconClose} onClick={reset}>Limpiar</Button>}
        </div>
      </Card>

      <Card className="overflow-hidden">
        {isLoading ? (
          <div className="grid h-48 place-items-center text-muted">Cargando…</div>
        ) : rows.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
            <h3 className="text-[15px] font-semibold text-text">Sin resultados</h3>
            <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-muted">No hay operaciones que coincidan con los filtros actuales.</p>
            <Button variant="outline" className="mt-5" onClick={reset}>Limpiar filtros</Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border bg-bg/30">
                  <SortHeader label="Identificación" col="identificacion" sort={sort} setSort={setSort} />
                  <SortHeader label="Nombre" col="nombre" sort={sort} setSort={setSort} />
                  <SortHeader label="Tipo" col="tipoCreditoNombre" sort={sort} setSort={setSort} />
                  <SortHeader label="Monto" col="monto" sort={sort} setSort={setSort} align="right" />
                  <SortHeader label="Inicio" col="fechaInicio" sort={sort} setSort={setSort} />
                  <SortHeader label="Plazo" col="plazoMeses" sort={sort} setSort={setSort} align="right" />
                  <th className="px-4 py-3 text-left text-[12px] font-semibold uppercase tracking-wider text-muted">Fecha fin</th>
                  <SortHeader label="Estado" col="estadoCodigo" sort={sort} setSort={setSort} />
                  <th className="px-4 py-3 text-right text-[12px] font-semibold uppercase tracking-wider text-muted">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o, i) => (
                  <tr key={o.operacionID} className={`group border-b border-border/60 transition-colors last:border-0 hover:bg-white/[0.03] ${i % 2 ? "bg-white/[0.012]" : ""}`}>
                    <td className="px-4 py-3 font-mono text-[13px] text-muted">{o.identificacion}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-bg/60 text-[10px] font-semibold text-muted ring-1 ring-border">
                          {o.nombre.trim().split(" ").map(p => p[0]).slice(0, 2).join("")}
                        </span>
                        <span className="text-sm font-medium text-text">{o.nombre.trim()}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><Badge tone={tipoTone(o.tipoCreditoNombre)}>{o.tipoCreditoNombre}</Badge></td>
                    <td className="px-4 py-3 text-right font-mono text-[13px] font-medium text-text tabular-nums">{fmtUSD(o.monto)}</td>
                    <td className="px-4 py-3 text-[13px] text-muted">{fmtFecha(o.fechaInicio)}</td>
                    <td className="px-4 py-3 text-right font-mono text-[13px] text-muted tabular-nums">{o.plazoMeses}m</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-[13px] text-muted" title="Calculada automáticamente: inicio + plazo">
                        <IconCalendarClock size={14} className="text-accentLight/70" />
                        {fmtFecha(o.fechaFin)}
                      </span>
                    </td>
                    <td className="px-4 py-3"><Badge tone={estadoTone(o.estadoCodigo)} dot>{o.estadoNombre}</Badge></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1 opacity-60 transition-opacity group-hover:opacity-100">
                        <button onClick={() => onEditar(o)} title="Editar" className="grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-white/8 hover:text-accentLight">
                          <IconPencil size={16} />
                        </button>
                        <button onClick={() => onEliminar(o)} title="Eliminar" className="grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-rose-500/12 hover:text-rose-300">
                          <IconTrash size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {rows.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3.5">
            <span className="text-[13px] text-muted">
              Mostrando <span className="font-mono text-text">{(curPage - 1) * PAGE_SIZE + 1}–{Math.min(curPage * PAGE_SIZE, filtered.length)}</span> de <span className="font-mono text-text">{filtered.length}</span>
            </span>
            <div className="flex items-center gap-1">
              <button disabled={curPage === 1} onClick={() => setPage(curPage - 1)} className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-borderHi hover:text-text disabled:opacity-40 disabled:pointer-events-none">
                <IconChevronLeft size={16} />
              </button>
              {Array.from({ length: pageCount }).map((_, i) => {
                const n = i + 1;
                if (pageCount > 7 && Math.abs(n - curPage) > 2 && n !== 1 && n !== pageCount) {
                  if (n === 2 || n === pageCount - 1) return <span key={n} className="px-1 text-muted">…</span>;
                  return null;
                }
                return (
                  <button key={n} onClick={() => setPage(n)}
                    className={`grid h-9 min-w-9 place-items-center rounded-lg px-2 font-mono text-[13px] transition-all ${n === curPage ? "bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] text-white shadow-glow-accent" : "border border-border text-muted hover:border-borderHi hover:text-text"}`}>
                    {n}
                  </button>
                );
              })}
              <button disabled={curPage === pageCount} onClick={() => setPage(curPage + 1)} className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-borderHi hover:text-text disabled:opacity-40 disabled:pointer-events-none">
                <IconChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
