import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { historicoConsolidado } from "@/content/documentos";
import { dataLonga } from "@/lib/formato";

export const metadata: Metadata = {
  title: "Atualizações",
  description:
    "Histórico de alterações das políticas e documentos da BRS Promotora, do mais recente para o mais antigo.",
};

/**
 * Responde "o que mudou desde que eu li isso?".
 *
 * É a página que se linka ao avisar parceiros e clientes de uma alteração —
 * por isso lista todas as versões de todos os documentos numa linha do tempo
 * só, em vez de obrigar a abrir os onze e comparar.
 */
export default function Atualizacoes() {
  const entradas = historicoConsolidado();

  // As versões são agrupadas por data: quando vários documentos mudam na
  // mesma revisão — que é como esses documentos costumam ser revisados — a
  // página mostra uma data com vários itens, e não a mesma data repetida.
  const porData = entradas.reduce<Map<string, typeof entradas>>((mapa, e) => {
    const lista = mapa.get(e.data) ?? [];
    lista.push(e);
    mapa.set(e.data, lista);
    return mapa;
  }, new Map());

  return (
    <div className="container-central py-12 lg:py-16">
      <nav aria-label="Trilha" className="nao-imprimir">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-corpo-sm text-tinta-fraca transition-colors hover:text-link"
        >
          <ChevronLeft size={15} aria-hidden />
          Todos os documentos
        </Link>
      </nav>

      <header className="mt-5 max-w-leitura">
        <h1 className="text-titulo-central text-tinta">Atualizações</h1>
        <p className="mt-4 text-corpo text-tinta-media">
          Toda alteração publicada nesta central, da mais recente para a mais
          antiga. Documentos em minuta ainda não têm data de vigência e por isso
          não aparecem aqui.
        </p>
      </header>

      {porData.size === 0 ? (
        <p className="mt-12 text-corpo text-tinta-media">
          Nenhuma alteração publicada até agora.
        </p>
      ) : (
        <ol className="mt-12 max-w-leitura space-y-10">
          {[...porData.entries()].map(([data, itens]) => (
            <li key={data}>
              <h2 className="text-subsecao text-tinta">
                <time dateTime={data}>{dataLonga(data)}</time>
              </h2>
              <ul className="mt-4 space-y-4 border-l border-linha pl-5">
                {itens.map((item) => (
                  <li key={`${item.doc.slug}-${item.versao}`}>
                    <Link
                      href={`/${item.doc.slug}`}
                      className="font-medium text-link underline decoration-link/35 underline-offset-2 transition-colors hover:text-link-hover hover:decoration-current"
                    >
                      {item.doc.tituloCurto}
                    </Link>
                    <span className="ml-2 text-meta text-tinta-fraca">
                      versão {item.versao}
                    </span>
                    <p className="mt-1 text-corpo-sm text-tinta-media">
                      {item.resumo}
                    </p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
