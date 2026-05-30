import { useCallback, useEffect, useState } from "react";
import { useCreateOperacion, useDeleteOperacion, useOperaciones, useUpdateOperacion } from "./api/hooks";
import { IconCheck, IconSparkles, IconTrash } from "./components/Icons";
import { Sidebar, Topbar, type NavKey } from "./components/layout/Layout";
import { ConfirmDelete, OperacionForm } from "./components/modals/OperacionForm";
import { Asistente } from "./pages/Asistente";
import { Dashboard } from "./pages/Dashboard";
import { Operaciones } from "./pages/Operaciones";
import { Configuracion, Reportes } from "./pages/Reportes";
import type { Operacion } from "./types";

type Theme = "dark" | "light";
type Toast = { msg: string; tone: "success" | "danger" };

function ToastMsg({ toast }: { toast: Toast | null }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 animate-toast">
      <div className="flex items-center gap-3 rounded-xl border border-border bg-surfaceHi/90 px-4 py-3 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <span className={`grid h-7 w-7 place-items-center rounded-full ${toast.tone === "danger" ? "bg-rose-500/15 text-rose-300" : "bg-emerald-500/15 text-emerald-300"}`}>
          {toast.tone === "danger" ? <IconTrash size={15} /> : <IconCheck size={15} />}
        </span>
        <span className="text-sm text-text">{toast.msg}</span>
      </div>
    </div>
  );
}

function AiPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      <div className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={onClose} />
      <div className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-[440px] flex-col border-l border-border bg-surface/85 backdrop-blur-2xl shadow-2xl shadow-black/50 transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] text-white">
              <IconSparkles size={18} />
            </div>
            <div>
              <div className="text-[15px] font-semibold text-text">Asistente IA</div>
              <div className="text-[12px] text-muted">Text-to-SQL en vivo</div>
            </div>
          </div>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-white/8 hover:text-text">
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-hidden p-4">
          {open && <Asistente embedded />}
        </div>
      </div>
    </>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem("cf-theme") as Theme) || "dark");
  const [active, setActive] = useState<NavKey>(() => (localStorage.getItem("cf-nav") as NavKey) || "dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Operacion | null>(null);
  const [deleting, setDeleting] = useState<Operacion | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [aiPanel, setAiPanel] = useState(false);

  const { data: operaciones = [] } = useOperaciones();
  const create = useCreateOperacion();
  const update = useUpdateOperacion();
  const del = useDeleteOperacion();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cf-theme", theme);
  }, [theme]);
  useEffect(() => { localStorage.setItem("cf-nav", active); }, [active]);

  const showToast = useCallback((msg: string, tone: Toast["tone"] = "success") => {
    setToast({ msg, tone });
    setTimeout(() => setToast(null), 2600);
  }, []);

  const toggleTheme = () => setTheme(t => (t === "dark" ? "light" : "dark"));
  const nuevaOp = () => { setEditing(null); setFormOpen(true); };
  const editarOp = (o: Operacion) => { setEditing(o); setFormOpen(true); };

  const guardar = (id: number | null, dto: Parameters<typeof create.mutate>[0]) => {
    if (id) {
      update.mutate({ id, dto }, {
        onSuccess: () => { setFormOpen(false); setEditing(null); showToast("Operación actualizada correctamente"); },
        onError: (e: any) => showToast(`Error: ${e.message}`, "danger"),
      });
    } else {
      create.mutate(dto, {
        onSuccess: () => { setFormOpen(false); setEditing(null); showToast("Operación creada correctamente"); },
        onError: (e: any) => showToast(`Error: ${e.message}`, "danger"),
      });
    }
  };

  const confirmarEliminar = (o: Operacion) => {
    del.mutate(o.operacionID, {
      onSuccess: () => { setDeleting(null); showToast("Operación eliminada", "danger"); },
      onError: (e: any) => showToast(`Error: ${e.message}`, "danger"),
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-bg text-text">
      <Sidebar active={active} onNav={setActive} collapsed={collapsed} setCollapsed={setCollapsed} opsCount={operaciones.length} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar active={active} theme={theme} toggleTheme={toggleTheme} />

        <main className="relative flex-1 overflow-y-auto px-6 py-7">
          {active === "dashboard" && <Dashboard onNuevaOp={nuevaOp} onNav={setActive} />}
          {active === "operaciones" && <Operaciones onNueva={nuevaOp} onEditar={editarOp} onEliminar={setDeleting} />}
          {active === "reportes" && <Reportes />}
          {active === "asistente" && <Asistente />}
          {active === "config" && <Configuracion theme={theme} toggleTheme={toggleTheme} />}
        </main>
      </div>

      {active !== "asistente" && (
        <button onClick={() => setAiPanel(true)}
          className="group fixed bottom-6 right-6 z-30 flex items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] py-3 pl-3 pr-5 text-white shadow-glow-accent transition-all duration-200 hover:scale-105 hover:brightness-110">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15"><IconSparkles size={17} /></span>
          <span className="text-sm font-medium">Preguntar a la IA</span>
        </button>
      )}

      <AiPanel open={aiPanel} onClose={() => setAiPanel(false)} />

      <OperacionForm open={formOpen} onClose={() => { setFormOpen(false); setEditing(null); }} onSave={guardar} editing={editing} busy={create.isPending || update.isPending} />
      <ConfirmDelete op={deleting} onClose={() => setDeleting(null)} onConfirm={confirmarEliminar} busy={del.isPending} />

      <ToastMsg toast={toast} />
    </div>
  );
}
