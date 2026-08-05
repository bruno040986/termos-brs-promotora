import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import {
  acharDocumento,
  categorias,
  documentos,
  type Documento,
} from "@/content/documentos";
import { site, indexavel } from "@/content/site";
import { dataLonga } from "@/lib/formato";
import { Sumario } from "@/components/ui/Sumario";
import { SeloStatus } from "@/components/ui/SeloStatus";
import { BotaoImprimir } from "@/components/ui/BotaoImprimir";

/**
 * Rota única de documento.
 *
 * Uma pasta por documento replicaria trilha, sumário, selo e metadata onze
 * vezes — e elas divergiriam na primeira alteração. Aqui o slug é resolvido
 * contra o registro; o que não estiver lá cai em `notFound()`, e não em erro.
 */

type Props = { params: Promise<{ documento: string }> };

export function generateStaticParams() {
  return documentos.map((d) => ({ documento: d.slug }));
}

/** Nada além do registro vira rota: o que não está publicado não existe. */
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { documento } = await params;
  const doc = acharDocumento(documento);
  if (!doc) return {};

  // Minuta nunca é indexada, mesmo com a indexação global ligada: um texto
  // jurídico não aprovado aparecendo na busca é pior do que página nenhuma.
  const indexar = indexavel && doc.status === "vigente";

  return {
    title: doc.tituloCurto,
    description: doc.resumo,
    robots: indexar
      ? { index: true, follow: true }
      : { index: false, follow: false },
    alternates: { canonical: `/${doc.slug}` },
    openGraph: {
      type: "article",
      title: `${doc.titulo} — ${site.organizacao}`,
      description: doc.resumo,
      url: `/${doc.slug}`,
    },
  };
}

export default async function PaginaDocumento({ params }: Props) {
  const { documento } = await params;
  const doc = acharDocumento(documento);
  if (!doc) notFound();

  const { default: Conteudo, sumario } = await doc.conteudo();

  return (
    <article className="container-central py-10 lg:py-14">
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
        <p className="text-rotulo uppercase text-tinta-fraca">
          {categorias[doc.categoria].rotulo}
        </p>
        <h1 className="mt-2 text-titulo-doc text-tinta">{doc.titulo}</h1>
        <p className="mt-3 hyphens-auto text-justify text-corpo text-tinta-media">
          {doc.resumo}
        </p>
        <SeloStatus doc={doc} />
      </header>

      <div className="mt-10 gap-12 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <Sumario itens={sumario} />
        </div>

        <div className="mt-8 min-w-0 lg:mt-0">
          {/*
            Texto justificado, com hifenização.

            A justificação vale só para parágrafo e item de lista — título e
            célula de tabela ficam de fora, porque em linha curta o
            alinhamento justificado abre buracos entre as palavras.

            `hyphens-auto` não é enfeite: em português, com palavras longas
            como "responsabilização" e "correspondentes", justificar sem
            hifenizar produz exatamente esses buracos numa coluna de 45rem. A
            hifenização depende do `lang="pt-BR"` declarado no `<html>`.
          */}
          <div className="max-w-leitura [&_li]:hyphens-auto [&_li]:text-justify [&_p]:hyphens-auto [&_p]:text-justify">
            <Conteudo />
          </div>

          <Historico doc={doc} />

          <div className="nao-imprimir mt-10 border-t border-linha pt-6">
            <BotaoImprimir />
          </div>
        </div>
      </div>
    </article>
  );
}

function Historico({ doc }: { doc: Documento }) {
  if (doc.historico.length === 0) return null;

  return (
    <section
      aria-labelledby="historico"
      className="mt-14 max-w-leitura border-t border-linha pt-8"
    >
      <h2 id="historico" className="text-subsecao text-tinta">
        Histórico de versões
      </h2>
      <ol className="mt-4 space-y-3">
        {doc.historico.map((v) => (
          <li
            key={`${v.versao}-${v.data}`}
            className="flex flex-col gap-x-3 gap-y-1 text-corpo-sm sm:flex-row"
          >
            <span className="shrink-0 font-medium text-tinta sm:w-40">
              Versão {v.versao}
              <span className="ml-2 font-normal text-tinta-fraca">
                <time dateTime={v.data}>{dataLonga(v.data)}</time>
              </span>
            </span>
            <span className="text-tinta-media">{v.resumo}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
