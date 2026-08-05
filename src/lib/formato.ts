/**
 * Formatação de datas.
 *
 * As datas vivem em ISO (AAAA-MM-DD) no registro e só ganham forma na
 * exibição. Elas são partidas à mão em vez de passarem por `new Date()`:
 * `new Date("2026-02-01")` é interpretado como meia-noite em UTC, e num fuso
 * negativo como o de Brasília isso volta como 31 de janeiro. Numa data de
 * vigência de documento jurídico, um dia de diferença é um erro de verdade.
 */

const MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
] as const;

function partes(iso: string): [number, number, number] | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const [, ano, mes, dia] = m;
  return [Number(ano), Number(mes), Number(dia)];
}

/** "2026-02-01" → "1º de fevereiro de 2026" */
export function dataLonga(iso: string): string {
  const p = partes(iso);
  if (!p) return iso;
  const [ano, mes, dia] = p;
  const ordinal = dia === 1 ? "1º" : String(dia);
  return `${ordinal} de ${MESES[mes - 1]} de ${ano}`;
}

/** "2026-02-01" → "01/02/2026" */
export function dataCurta(iso: string): string {
  const p = partes(iso);
  if (!p) return iso;
  const [ano, mes, dia] = p;
  return `${String(dia).padStart(2, "0")}/${String(mes).padStart(2, "0")}/${ano}`;
}
