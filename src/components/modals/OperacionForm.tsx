import { useEffect, useState, type ReactNode } from "react";
import { useEstados, useTiposCredito } from "../../api/hooks";
import { addMonths, fmtFecha, toDateInput } from "../../lib/format";
import type { Operacion, OperacionInput } from "../../types";
import { IconCalendar, IconCalendarClock, IconCheck, IconClose, IconPencil, IconPlus, IconTrash } from "../Icons";
import { Badge, Button, Field, Input, inputCls, Select, Stepper } from "../ui/UI";

function Modal({ open, onClose, children, width = 560 }: { open: boolean; onClose: () => void; children: ReactNode; width?: number }) {
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm animate-fade" onClick={onClose} />
      <div className="relative w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-white/[0.08] bg-surfaceHi/85 shadow-2xl shadow-black/60 backdrop-blur-2xl animate-modal" style={{ maxWidth: width }}>
        {children}
      </div>
    </div>
  );
}

interface FormState {
  identificacion: string;
  nombre: string;
  tipoCreditoCodigo: string;
  monto: string;
  fechaInicio: string;
  plazoMeses: number;
  estadoCodigo: string;
}

const TODAY = new Date().toISOString().slice(0, 10);

export function OperacionForm({ open, onClose, onSave, editing, busy }: {
  open: boolean; onClose: () => void;
  onSave: (id: number | null, dto: OperacionInput) => void;
  editing: Operacion | null; busy?: boolean;
}) {
  const { data: tipos = [] } = useTiposCredito();
  const { data: estados = [] } = useEstados();

  const blank: FormState = {
    identificacion: "", nombre: "",
    tipoCreditoCodigo: tipos[0]?.codigo || "002",
    monto: "", fechaInicio: TODAY, plazoMeses: 12,
    estadoCodigo: "PEN",
  };
  const [form, setForm] = useState<FormState>(blank);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(editing ? {
        identificacion: editing.identificacion.trim(),
        nombre: editing.nombre.trim(),
        tipoCreditoCodigo: editing.tipoCreditoCodigo,
        monto: String(editing.monto),
        fechaInicio: toDateInput(editing.fechaInicio),
        plazoMeses: editing.plazoMeses,
        estadoCodigo: editing.estadoCodigo,
      } : { ...blank, tipoCreditoCodigo: tipos[0]?.codigo || "002" });
      setTouched(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, editing, tipos.length]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm(f => ({ ...f, [k]: v }));
  const fechaFin = form.fechaInicio ? addMonths(form.fechaInicio, form.plazoMeses || 0) : "";

  const montoNum = parseFloat(String(form.monto).replace(/[^0-9.]/g, "")) || 0;
  const errors = {
    identificacion: !form.identificacion.trim(),
    nombre: !form.nombre.trim(),
    monto: montoNum <= 0,
  };
  const valid = !errors.identificacion && !errors.nombre && !errors.monto;

  const submit = () => {
    setTouched(true);
    if (!valid) return;
    const dto: OperacionInput = {
      identificacion: form.identificacion.trim(),
      nombre: form.nombre.trim(),
      tipoCreditoCodigo: form.tipoCreditoCodigo,
      monto: montoNum,
      fechaInicio: form.fechaInicio,
      plazoMeses: form.plazoMeses,
      estadoCodigo: form.estadoCodigo,
    };
    onSave(editing?.operacionID || null, dto);
  };

  const errCls = (k: keyof typeof errors) => (touched && errors[k] ? "!border-rose-500/70 !ring-rose-500/20 ring-2" : "");

  return (
    <Modal open={open} onClose={onClose} width={620}>
      <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] text-white shadow-glow-accent">
            {editing ? <IconPencil size={18} /> : <IconPlus size={18} />}
          </div>
          <div>
            <h2 className="text-[17px] font-semibold text-text">{editing ? "Editar operación" : "Nueva operación"}</h2>
            <p className="mt-0.5 text-[13px] text-muted">{editing ? `Operación #${String(editing.operacionID).padStart(4, "0")}` : "Registra una nueva colocación de crédito"}</p>
          </div>
        </div>
        <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-white/8 hover:text-text">
          <IconClose size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-2">
        <Field label="Identificación" htmlFor="f-id">
          <Input id="f-id" value={form.identificacion} onChange={e => set("identificacion", e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="1718564883" className={`font-mono ${errCls("identificacion")}`} inputMode="numeric" />
        </Field>
        <Field label="Nombre del cliente" htmlFor="f-nombre">
          <Input id="f-nombre" value={form.nombre} onChange={e => set("nombre", e.target.value)} placeholder="Nombre y apellido" className={errCls("nombre")} />
        </Field>

        <Field label="Tipo de crédito">
          <Select value={form.tipoCreditoCodigo} onChange={v => set("tipoCreditoCodigo", v)}
            options={tipos.map(t => ({ value: t.codigo, label: t.nombre }))} />
        </Field>
        <Field label="Monto (USD)" htmlFor="f-monto">
          <Input id="f-monto" prefix="$" value={form.monto}
            onChange={e => set("monto", e.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="0" className={errCls("monto")} inputMode="decimal" />
        </Field>

        <Field label="Fecha de inicio" htmlFor="f-inicio">
          <div className="relative">
            <input id="f-inicio" type="date" value={form.fechaInicio} onChange={e => set("fechaInicio", e.target.value)} className={`${inputCls} pr-9`} />
            <IconCalendar size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
          </div>
        </Field>
        <Field label="Plazo (meses)">
          <Stepper value={form.plazoMeses} onChange={v => set("plazoMeses", v)} min={1} max={600} />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Fecha de fin">
            <div className="flex items-center justify-between rounded-lg border border-dashed border-accent/40 bg-accent/[0.06] px-3.5 h-11">
              <span className="inline-flex items-center gap-2 font-mono text-sm text-text">
                <IconCalendarClock size={16} className="text-accentLight" />
                {fechaFin ? fmtFecha(fechaFin) : "—"}
              </span>
              <Badge tone="indigo" className="!text-[11px]">
                <IconCheck size={12} /> Calculado automáticamente
              </Badge>
            </div>
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field label="Estado de la operación">
            <Select value={form.estadoCodigo} onChange={v => set("estadoCodigo", v)}
              options={estados.map(e => ({ value: e.codigo, label: e.nombre }))} />
          </Field>
        </div>

        {touched && !valid && (
          <div className="sm:col-span-2 -mt-1 text-[12px] text-rose-300">Completa los campos obligatorios: identificación, nombre y un monto válido.</div>
        )}
      </div>

      <div className="flex items-center justify-end gap-2.5 border-t border-white/[0.07] bg-bg/30 px-6 py-4">
        <Button variant="ghost" onClick={onClose}>Cancelar</Button>
        <Button onClick={submit} icon={IconCheck} disabled={busy}>{editing ? "Guardar cambios" : "Guardar operación"}</Button>
      </div>
    </Modal>
  );
}

export function ConfirmDelete({ op, onClose, onConfirm, busy }: { op: Operacion | null; onClose: () => void; onConfirm: (o: Operacion) => void; busy?: boolean }) {
  return (
    <Modal open={!!op} onClose={onClose} width={420}>
      {op && (
        <div className="p-6">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-rose-500/12 text-rose-300 ring-1 ring-rose-500/25">
            <IconTrash size={22} />
          </div>
          <h2 className="text-[17px] font-semibold text-text">Eliminar operación</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            ¿Seguro que deseas eliminar la operación de <span className="font-medium text-text">{op.nombre.trim()}</span> por <span className="font-mono text-text">${op.monto.toLocaleString("en-US", { maximumFractionDigits: 0 })}</span>? Esta acción no se puede deshacer.
          </p>
          <div className="mt-6 flex justify-end gap-2.5">
            <Button variant="ghost" onClick={onClose}>Cancelar</Button>
            <Button variant="danger" className="bg-rose-500/10 hover:bg-rose-500/20" icon={IconTrash} disabled={busy} onClick={() => onConfirm(op)}>Eliminar</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
