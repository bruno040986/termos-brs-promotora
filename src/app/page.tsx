import {
  documentos,
  categorias,
  ordemCategorias,
  ultimaAtualizacao,
} from "@/content/documentos";
import { site } from "@/content/site";
import {
  ListaDocumentos,
  type ItemLista,
  type GrupoCategoria,
} from "@/components/ui/ListaDocumentos";
import Link from "next/link";
import { History } from "lucide-react";

/**
 * A central.
 *
 * Formato de índice, não de vitrine: linhas com título, uma linha de resumo e
 * a data da última alteração. É a forma que o próprio Bruno apontou como
 * referência (whatsapp.com/legal), com a categorização e o histórico por cima.
 */
export default function Central() {
  // `conteudo` é função e não atravessa a fronteira servidor/cliente. Só o
  // recorte serializável desce para o componente de lista.
  const itens: ItemLista[] = documentos.map((d) => ({
    slug: d.slug,
    tituloCurto: d.tituloCurto,
    resumo: d.resumo,
    categoria: d.categoria,
    status: d.status,
    atualizadoEm: ultimaAtualizacao(d),
    palavrasChave: d.palavrasChave,
  }));

  const grupos: GrupoCategoria[] = ordemCategorias.map((c) => ({
    categoria: c,
    ...categorias[c],
  }));

  return (
    <div className="container-central py-12 lg:py-16">
      <header className="max-w-leitura">
        <p className="text-rotulo uppercase text-tinta-fraca">
          {site.organizacao}
        </p>
        <h1 className="mt-2 text-titulo-central text-tinta">{site.nome}</h1>
        <p className="mt-4 text-corpo text-tinta-media">
          Aqui ficam, em um só lugar, as políticas, os termos e os documentos de
          integridade que valem para todos os sites, sistemas e canais de
          atendimento da {site.empresa.razaoSocial}. Cada documento tem endereço
          próprio e permanente, e pode ser citado por seção.
        </p>

        <Link
          href="/atualizacoes"
          className="nao-imprimir mt-5 inline-flex items-center gap-2 text-corpo-sm text-link underline decoration-link/35 underline-offset-2 transition-colors hover:text-link-hover hover:decoration-current"
        >
          <History size={15} aria-hidden />
          Ver o que mudou e quando
        </Link>
      </header>

      <ListaDocumentos itens={itens} grupos={grupos} />
    </div>
  );
}
