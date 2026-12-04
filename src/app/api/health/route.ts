export const dynamic = "force-dynamic";

/** Saúde do processo (contêiner/Traefik). Sem autenticação e sem acesso a banco. */
export function GET() {
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
