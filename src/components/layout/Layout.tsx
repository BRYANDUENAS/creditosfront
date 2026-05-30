import { IconBell, IconChevronDown, IconChevronRight, IconChevronsLeft, IconDashboard, IconMoon, IconOperaciones, IconReportes, IconSearch, IconSettings, IconSparkles, IconSun } from "../Icons";

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: IconDashboard },
  { key: "operaciones", label: "Operaciones", icon: IconOperaciones },
  { key: "reportes", label: "Reportes", icon: IconReportes },
  { key: "asistente", label: "Asistente IA", icon: IconSparkles },
  { key: "config", label: "Configuración", icon: IconSettings },
] as const;

export type NavKey = (typeof NAV)[number]["key"];

const PAGE_TITLE: Record<NavKey, string> = {
  dashboard: "Dashboard",
  operaciones: "Operaciones de crédito",
  reportes: "Reportes",
  asistente: "Asistente IA",
  config: "Configuración",
};

function Logo({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="flex items-center gap-2.5 overflow-hidden">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] shadow-glow-accent">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 16c3-6 6-9 9-9M4 16h5M13 7v5" />
          <path d="M16 18l3-3 3 3" />
        </svg>
      </div>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-text">CrediFlow</span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted/70">Crédito · Ops</span>
        </div>
      )}
    </div>
  );
}

export function Sidebar({ active, onNav, collapsed, setCollapsed, opsCount }: {
  active: NavKey; onNav: (k: NavKey) => void;
  collapsed: boolean; setCollapsed: (fn: (c: boolean) => boolean) => void;
  opsCount: number;
}) {
  return (
    <aside className={`relative z-20 flex shrink-0 flex-col border-r border-border bg-surface/70 backdrop-blur-xl transition-all duration-300 ${collapsed ? "w-[76px]" : "w-[240px]"}`}>
      <div className={`flex h-16 items-center ${collapsed ? "justify-center px-0" : "px-5"}`}>
        <Logo collapsed={collapsed} />
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3 py-3">
        {NAV.map(item => {
          const ItemIcon = item.icon;
          const isActive = active === item.key;
          return (
            <button key={item.key} onClick={() => onNav(item.key)}
              title={collapsed ? item.label : undefined}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${isActive ? "text-text" : "text-muted hover:text-text hover:bg-white/[0.04]"} ${collapsed ? "justify-center" : ""}`}>
              {isActive && <span className="absolute inset-0 rounded-xl bg-[linear-gradient(135deg,rgba(99,102,241,0.18),rgba(139,92,246,0.14))] ring-1 ring-inset ring-accent/30" />}
              {isActive && !collapsed && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-[linear-gradient(180deg,#6366F1,#8B5CF6)]" />}
              <ItemIcon size={19} className={`relative shrink-0 ${isActive ? "text-accentLight" : ""}`} />
              {!collapsed && <span className="relative">{item.label}</span>}
              {!collapsed && item.key === "operaciones" && (
                <span className="relative ml-auto rounded-full bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-muted">{opsCount}</span>
              )}
            </button>
          );
        })}
      </nav>
      {!collapsed && (
        <div className="mx-3 mb-3 rounded-xl border border-border bg-bg/50 p-3.5">
          <div className="flex items-center gap-2 text-[12px] font-medium text-text">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            API conectada
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{opsCount} operaciones activas · datos en vivo desde SQL Server.</p>
        </div>
      )}
      <button onClick={() => setCollapsed(c => !c)} className="flex h-12 items-center justify-center gap-2 border-t border-border text-muted transition-colors hover:text-text" title={collapsed ? "Expandir" : "Colapsar"}>
        <IconChevronsLeft size={18} className={`transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} />
        {!collapsed && <span className="text-[12px]">Colapsar</span>}
      </button>
    </aside>
  );
}

export function Topbar({ active, theme, toggleTheme }: { active: NavKey; theme: "dark" | "light"; toggleTheme: () => void }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-bg/70 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted">CrediFlow</span>
        <IconChevronRight size={15} className="text-muted/50" />
        <span className="font-medium text-text">{PAGE_TITLE[active]}</span>
      </div>
      <div className="relative ml-4 hidden max-w-md flex-1 md:block">
        <IconSearch size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input placeholder="Buscar operación, cliente o ID…"
          className="h-9 w-full rounded-lg border border-border bg-surface/60 pl-9 pr-16 text-sm text-text placeholder:text-muted/60 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30" />
        <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-muted">⌘K</kbd>
      </div>
      <div className="ml-auto flex items-center gap-1.5">
        <button className="relative grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-text">
          <IconBell size={18} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-400 ring-2 ring-bg" />
        </button>
        <button onClick={toggleTheme} className="grid h-9 w-9 place-items-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-text" title={theme === "dark" ? "Modo claro" : "Modo oscuro"}>
          {theme === "dark" ? <IconSun size={18} /> : <IconMoon size={18} />}
        </button>
        <div className="mx-1 h-6 w-px bg-border" />
        <button className="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2.5 transition-colors hover:bg-white/5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] text-[12px] font-semibold text-white">VR</span>
          <span className="hidden text-left leading-tight lg:block">
            <span className="block text-[13px] font-medium text-text">Valeria Ríos</span>
            <span className="block text-[11px] text-muted">Analista sénior</span>
          </span>
          <IconChevronDown size={15} className="hidden text-muted lg:block" />
        </button>
      </div>
    </header>
  );
}
