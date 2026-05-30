import { useEffect, useRef, useState } from "react";
import { useChatIA } from "../api/hooks";
import { IconSend, IconSparkles } from "../components/Icons";
import { Button } from "../components/ui/UI";

const SUGERENCIAS = [
  "Top 5 operaciones por monto",
  "Cuántas operaciones aprobadas hay",
  "Monto promedio por tipo de crédito",
  "Operaciones rechazadas en los últimos meses",
];

interface Mensaje {
  role: "user" | "ai";
  text?: string;
  typing?: boolean;
  sql?: string | null;
  datos?: Record<string, unknown>[] | null;
}

export function AiAvatar({ size = 32 }: { size?: number }) {
  return (
    <span className="relative grid shrink-0 place-items-center rounded-full" style={{ width: size, height: size }}>
      <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#6366F1,#8B5CF6,#22D3EE,#6366F1)]" style={{ animation: "spin 4s linear infinite" }} />
      <span className="absolute inset-[2px] rounded-full bg-surfaceHi" />
      <IconSparkles size={size * 0.5} className="relative text-accentLight" />
    </span>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-1">
      {[0, 1, 2].map(i => (
        <span key={i} className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.9s" }} />
      ))}
    </span>
  );
}

function DataTable({ rows }: { rows: Record<string, unknown>[] }) {
  if (!rows.length) return null;
  const cols = Object.keys(rows[0]);
  return (
    <div className="mt-2 overflow-x-auto rounded-lg border border-border bg-bg/40">
      <table className="w-full text-[12px]">
        <thead>
          <tr className="border-b border-border bg-bg/60 text-muted">
            {cols.map(c => <th key={c} className="px-3 py-2 text-left font-medium">{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, 10).map((r, i) => (
            <tr key={i} className="border-b border-border/40 last:border-0 text-text">
              {cols.map(c => {
                const v = r[c];
                const str = v == null ? "—" : typeof v === "number" ? v.toLocaleString("en-US") : String(v);
                return <td key={c} className="px-3 py-2 font-mono text-[12px] tabular-nums">{str}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > 10 && <div className="px-3 py-1.5 text-[11px] text-muted">…y {rows.length - 10} filas más</div>}
    </div>
  );
}

function Bubble({ msg }: { msg: Mensaje }) {
  if (msg.role === "user") {
    return (
      <div className="flex justify-end gap-3">
        <div className="max-w-[78%] rounded-2xl rounded-tr-md bg-[linear-gradient(135deg,#6366F1,#8B5CF6)] px-4 py-2.5 text-sm text-white shadow-glow-accent">
          {msg.text}
        </div>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-bg/60 text-[11px] font-semibold text-muted ring-1 ring-border">VR</span>
      </div>
    );
  }
  return (
    <div className="flex gap-3">
      <AiAvatar />
      <div className="max-w-[82%] space-y-3 rounded-2xl rounded-tl-md border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-muted">
        {msg.typing ? <TypingDots /> : (
          <>
            <p className="text-[14px] text-muted whitespace-pre-wrap">{msg.text}</p>
            {msg.sql && (
              <details className="rounded-lg border border-border bg-bg/40 px-3 py-2 text-[12px]">
                <summary className="cursor-pointer text-accentLight">SQL ejecutado</summary>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap font-mono text-[11.5px] text-muted">{msg.sql}</pre>
              </details>
            )}
            {msg.datos && msg.datos.length > 0 && <DataTable rows={msg.datos} />}
          </>
        )}
      </div>
    </div>
  );
}

export function Asistente({ embedded = false }: { embedded?: boolean }) {
  const [msgs, setMsgs] = useState<Mensaje[]>([
    { role: "ai", text: "Hola Valeria 👋 Soy tu asistente conectado a la base de datos. Pregúntame en lenguaje natural y consulto SQL en vivo. Por ejemplo: \"top 5 operaciones por monto\" o \"cuántas hay aprobadas\"." },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const chat = useChatIA();

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgs]);

  const enviar = (text: string) => {
    if (!text.trim() || chat.isPending) return;
    setInput("");
    setMsgs(m => [...m, { role: "user", text }, { role: "ai", typing: true }]);
    chat.mutate(text, {
      onSuccess: (r) => {
        setMsgs(m => {
          const copy = m.slice(0, -1);
          return [...copy, { role: "ai", text: r.respuesta, sql: r.sqlEjecutado, datos: r.datos }];
        });
      },
      onError: (e: any) => {
        setMsgs(m => {
          const copy = m.slice(0, -1);
          return [...copy, { role: "ai", text: `No pude procesar la consulta: ${e.message || "error desconocido"}` }];
        });
      },
    });
  };

  return (
    <div className={`mx-auto flex w-full flex-col ${embedded ? "h-full" : "h-[calc(100vh-8rem)] max-w-3xl"}`}>
      {!embedded && (
        <div className="mb-4 flex items-center gap-3">
          <AiAvatar size={40} />
          <div>
            <h1 className="flex items-center gap-2 text-[22px] font-semibold tracking-tight text-text">Asistente IA</h1>
            <p className="text-[13px] text-muted">Text-to-SQL · conectado a SQL Server</p>
          </div>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto rounded-2xl border border-border bg-bg/30 p-5">
        {msgs.map((m, i) => <Bubble key={i} msg={m} />)}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {SUGERENCIAS.map(s => (
          <button key={s} onClick={() => enviar(s)} disabled={chat.isPending}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-[12.5px] text-muted transition-all hover:border-accent/40 hover:text-text hover:bg-accent/[0.06] disabled:opacity-50">
            <IconSparkles size={13} className="text-accentLight" /> {s}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-end gap-2 rounded-2xl border border-border bg-surface p-2 transition-all focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
        <textarea value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); enviar(input); } }}
          rows={1} placeholder="Escribe tu pregunta…"
          className="max-h-32 flex-1 resize-none bg-transparent px-3 py-2 text-sm text-text placeholder:text-muted/60 focus:outline-none" />
        <Button size="icon" onClick={() => enviar(input)} disabled={!input.trim() || chat.isPending} className="h-9 w-9 rounded-xl">
          <IconSend size={17} />
        </Button>
      </div>
    </div>
  );
}
