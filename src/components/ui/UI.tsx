import { useEffect, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactElement, type ReactNode } from "react";
import { IconCheck, IconChevronDown } from "../Icons";

type IconComp = (p: { size?: number; className?: string }) => ReactElement;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline" | "danger" | "subtle";
  size?: "sm" | "md" | "lg" | "icon";
  icon?: IconComp;
}

export function Button({ variant = "primary", size = "md", icon: IconC, children, className = "", ...rest }: ButtonProps) {
  const sizes: Record<string, string> = {
    sm: "h-8 px-3 text-[13px] gap-1.5",
    md: "h-10 px-4 text-sm gap-2",
    lg: "h-11 px-5 text-sm gap-2",
    icon: "h-9 w-9 justify-center",
  };
  const base = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";
  const variants: Record<string, string> = {
    primary: "text-white shadow-glow-accent bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] hover:brightness-110 active:brightness-95",
    ghost: "text-muted hover:text-text hover:bg-white/5",
    outline: "text-text border border-border bg-surface hover:bg-white/[0.04] hover:border-borderHi",
    danger: "text-rose-300 hover:text-rose-200 hover:bg-rose-500/10",
    subtle: "text-text bg-white/[0.06] hover:bg-white/[0.1]",
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      {IconC && <IconC size={size === "sm" ? 15 : 17} />}
      {children}
    </button>
  );
}

interface BadgeProps {
  tone?: "neutral" | "success" | "warning" | "indigo" | "cyan" | "violet" | "danger";
  dot?: boolean;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = "neutral", dot = false, children, className = "" }: BadgeProps) {
  const tones: Record<string, string> = {
    neutral: "bg-white/[0.06] text-muted border-border",
    success: "bg-emerald-500/12 text-emerald-300 border-emerald-500/25",
    warning: "bg-amber-500/12 text-amber-300 border-amber-500/25",
    danger: "bg-rose-500/12 text-rose-300 border-rose-500/25",
    indigo: "bg-indigo-500/14 text-indigo-300 border-indigo-500/25",
    cyan: "bg-cyan-500/14 text-cyan-300 border-cyan-500/25",
    violet: "bg-purple-500/14 text-purple-300 border-purple-500/25",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-medium leading-5 ${tones[tone]} ${className}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function Toggle({ checked, onChange, id }: { checked: boolean; onChange: (v: boolean) => void; id?: string }) {
  return (
    <button id={id} type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${checked ? "bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] shadow-glow-accent" : "bg-white/10"}`}>
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${checked ? "translate-x-[22px]" : "translate-x-0.5"}`} />
    </button>
  );
}

export function Card({ className = "", children, hover = false }: { className?: string; children: ReactNode; hover?: boolean }) {
  return (
    <div className={`rounded-2xl border border-border bg-surface ${hover ? "transition-all duration-200 hover:border-borderHi" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function Field({ label, hint, children, htmlFor }: { label?: string; hint?: string; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label htmlFor={htmlFor} className="text-[13px] font-medium text-muted">{label}</label>}
      {children}
      {hint && <span className="text-[12px] text-muted/70">{hint}</span>}
    </div>
  );
}

export const inputCls = "w-full h-10 rounded-lg border border-border bg-bg/60 px-3 text-sm text-text placeholder:text-muted/60 transition-all duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  prefix?: string;
}

export function Input({ prefix, className = "", ...rest }: InputProps) {
  if (prefix) {
    return (
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted font-mono">{prefix}</span>
        <input className={`${inputCls} pl-7 font-mono ${className}`} {...rest} />
      </div>
    );
  }
  return <input className={`${inputCls} ${className}`} {...rest} />;
}

interface SelectOption { value: string; label: string }
interface SelectProps {
  value: string;
  onChange: (v: string) => void;
  options: (string | SelectOption)[];
  placeholder?: string;
  className?: string;
  size?: "sm" | "md";
}

export function Select({ value, onChange, options, placeholder = "Seleccionar", className = "", size = "md" }: SelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const norm = (o: string | SelectOption): SelectOption => typeof o === "string" ? { value: o, label: o } : o;
  const current = options.map(norm).find(o => o.value === value);
  const label = current ? current.label : placeholder;
  const h = size === "sm" ? "h-9" : "h-10";
  return (
    <div ref={ref} className={`relative ${className}`}>
      <button type="button" onClick={() => setOpen(o => !o)}
        className={`${h} w-full inline-flex items-center justify-between gap-2 rounded-lg border border-border bg-bg/60 px-3 text-sm transition-all duration-200 hover:border-borderHi focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 ${current ? "text-text" : "text-muted/70"}`}>
        <span className="truncate">{label}</span>
        <IconChevronDown size={16} className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="absolute z-30 mt-1.5 max-h-60 w-full overflow-y-auto rounded-lg border border-border bg-surfaceHi shadow-2xl shadow-black/40 backdrop-blur-xl animate-pop">
          {options.map(norm).map(o => {
            const active = o.value === value;
            return (
              <button key={o.value} type="button" onClick={() => { onChange(o.value); setOpen(false); }}
                className={`flex w-full items-center justify-between px-3 py-2 text-sm transition-colors ${active ? "bg-accent/12 text-text" : "text-muted hover:bg-white/[0.05] hover:text-text"}`}>
                {o.label}
                {active && <IconCheck size={15} className="text-accent" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Stepper({ value, onChange, min = 1, max = 600, step = 1 }: { value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number }) {
  const set = (v: number) => onChange(Math.max(min, Math.min(max, v)));
  return (
    <div className="flex h-10 items-stretch rounded-lg border border-border bg-bg/60 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30 transition-all">
      <button type="button" onClick={() => set(value - step)} className="px-3 text-muted hover:text-text transition-colors">−</button>
      <input type="text" inputMode="numeric" value={value}
        onChange={e => { const n = parseInt(e.target.value.replace(/\D/g, ""), 10); set(isNaN(n) ? min : n); }}
        className="w-full bg-transparent text-center font-mono text-sm text-text focus:outline-none" />
      <button type="button" onClick={() => set(value + step)} className="px-3 text-muted hover:text-text transition-colors">+</button>
    </div>
  );
}

export function Segmented({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: (string | SelectOption)[] }) {
  return (
    <div className="inline-flex rounded-lg border border-border bg-bg/50 p-0.5">
      {options.map(o => {
        const v = typeof o === "string" ? o : o.value;
        const l = typeof o === "string" ? o : o.label;
        const active = v === value;
        return (
          <button key={v} type="button" onClick={() => onChange(v)}
            className={`relative rounded-[7px] px-3 h-8 text-[13px] font-medium transition-all duration-200 ${active ? "text-text bg-white/[0.08] shadow-sm" : "text-muted hover:text-text"}`}>
            {l}
          </button>
        );
      })}
    </div>
  );
}
