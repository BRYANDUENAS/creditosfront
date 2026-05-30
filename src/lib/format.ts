export const fmtUSD = (n: number) =>
  "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });

export const fmtUSDk = (n: number) => {
  if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  if (n >= 1000) return "$" + (n / 1000).toFixed(0) + "K";
  return "$" + n;
};

export const fmtFecha = (s: string) => {
  if (!s) return "";
  const d = new Date(s);
  const meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return `${String(d.getDate()).padStart(2, "0")} ${meses[d.getMonth()]} ${d.getFullYear()}`;
};

export const toDateInput = (s: string) => {
  if (!s) return "";
  return new Date(s).toISOString().slice(0, 10);
};

export const addMonths = (dateStr: string, months: number): string => {
  const d = new Date(dateStr);
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() < day) d.setDate(0);
  return d.toISOString().slice(0, 10);
};

export const TIPO_COLOR: Record<string, string> = {
  Corporativo: "#6366F1",
  "Crédito Corporativo": "#6366F1",
  Consumo: "#22D3EE",
  "Crédito de Consumo": "#22D3EE",
  Microcrédito: "#A855F7",
  "Micro Crédito": "#A855F7",
};

export const tipoTone = (t: string): "indigo" | "cyan" | "violet" | "neutral" => {
  if (t?.toLowerCase().includes("corporativo")) return "indigo";
  if (t?.toLowerCase().includes("consumo")) return "cyan";
  if (t?.toLowerCase().includes("micro")) return "violet";
  return "neutral";
};
