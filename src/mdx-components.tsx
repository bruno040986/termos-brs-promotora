import type { MDXComponents } from "mdx/types";
import { Link2 } from "lucide-react";

/**
 * Tipografia dos documentos.
 *
 * Os `.mdx` são só prosa: nenhum deles traz classe, estilo ou componente. Toda
 * a aparência é decidida aqui, de modo que ajustar a leitura de 11 documentos
 * seja mexer em um arquivo — e que o texto convertido dos PDFs continue sendo
 * comparável, linha a linha, com o original.
 */

/** Título com âncora permanente: é assim que outro site da BRS cita uma cláusula. */
function Titulo({
  nivel,
  id,
  children,
}: {
  nivel: 2 | 3;
  id?: string;
  children?: React.ReactNode;
}) {
  const Tag = nivel === 2 ? "h2" : "h3";
  const tamanho =
    nivel === 2
      ? "text-secao mt-12 first:mt-0 scroll-mt-24"
      : "text-subsecao mt-8 scroll-mt-24";

  return (
    <Tag id={id} className={`group relative ${tamanho} text-tinta`}>
      {children}
      {id && (
        <a
          href={`#${id}`}
          aria-label="Link permanente para esta seção"
          className="nao-imprimir ml-2 inline-flex align-middle text-tinta-fraca opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 hover:text-link"
        >
          <Link2 size={16} aria-hidden />
        </a>
      )}
    </Tag>
  );
}

export function useMDXComponents(componentes: MDXComponents): MDXComponents {
  return {
    h2: (props) => <Titulo nivel={2} {...props} />,
    h3: (props) => <Titulo nivel={3} {...props} />,

    p: (props) => <p className="mt-4 text-corpo text-tinta-media" {...props} />,

    /**
     * As alíneas dos documentos de compliance ("a)", "b)", ...) viraram lista
     * ordenada na conversão, porque Markdown só aceita dígito como marcador.
     * `lower-alpha` devolve a letra na exibição — e as letras importam: os
     * próprios documentos citam "alínea b" no corpo do texto.
     */
    ol: (props) => (
      <ol
        className="mt-4 list-[lower-alpha] space-y-2 pl-7 text-corpo text-tinta-media marker:text-tinta-fraca marker:font-medium"
        {...props}
      />
    ),
    ul: (props) => (
      <ul
        className="mt-4 list-disc space-y-2 pl-7 text-corpo text-tinta-media marker:text-tinta-fraca"
        {...props}
      />
    ),
    li: (props) => <li className="pl-1" {...props} />,

    a: (props) => (
      <a
        className="text-link underline decoration-link/35 underline-offset-2 transition-colors hover:text-link-hover hover:decoration-current"
        {...props}
      />
    ),

    strong: (props) => (
      <strong className="font-semibold text-tinta" {...props} />
    ),

    blockquote: (props) => (
      <blockquote
        className="mt-6 border-l-2 border-linha pl-5 text-corpo-sm text-tinta-fraca italic"
        {...props}
      />
    ),

    hr: () => <hr className="my-10 border-linha" />,

    /*
      Tabela larga rola dentro do próprio contêiner: a página nunca rola na
      horizontal, nem em 375px.

      A primeira coluna não quebra. Nestas tabelas ela carrega o identificador
      da linha — na de telefones, o próprio número — e "(61) 3199-1641"
      partido em duas linhas fica ilegível justamente onde a leitura precisa
      ser inequívoca. Como o contêiner já rola, forçar o nowrap não estoura
      nada.

      O texto das células nunca é justificado: em coluna estreita, justificar
      abre buracos entre as palavras.
    */
    table: (props) => (
      <div className="mt-6 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <table
          className="w-full min-w-lg border-collapse text-corpo-sm [&_td:first-child]:whitespace-nowrap [&_th:first-child]:whitespace-nowrap [&_td]:text-left [&_td]:hyphens-none"
          {...props}
        />
      </div>
    ),
    th: (props) => (
      <th
        className="border-b border-linha py-2.5 pr-4 text-left font-semibold text-tinta"
        {...props}
      />
    ),
    td: (props) => (
      <td
        className="border-b border-linha-fraca py-2.5 pr-4 align-top text-tinta-media"
        {...props}
      />
    ),

    ...componentes,
  };
}
