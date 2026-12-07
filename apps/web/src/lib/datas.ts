const FUSO = "America/Sao_Paulo";

/** Data de hoje no formato AAAA-MM-DD, no horário de Brasília. */
export function hojeISO() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: FUSO }).format(new Date());
}

/** "2026-03-15" → "15/03/2026" */
export function formatarData(iso: string | null) {
  if (!iso) return "";
  const [ano, mes, dia] = iso.slice(0, 10).split("-");
  return `${dia}/${mes}/${ano}`;
}

export function anoAtual() {
  return Number(hojeISO().slice(0, 4));
}
