import Link from "next/link";
import { site } from "@/content/site";
import { Logotipo } from "@/components/ui/Logotipo";

/**
 * Cabeçalho fixo e deliberadamente magro.
 *
 * Não há menu: a central inteira cabe numa página, e a navegação de verdade é
 * o índice dela. Um menu com doze documentos repetiria o índice e roubaria a
 * altura de tela que a leitura precisa.
 */
export function Cabecalho() {
  return (
    <header className="nao-imprimir sticky top-0 z-40 border-b border-linha bg-superficie/85 backdrop-blur-sm">
      <div className="container-central flex min-h-18 items-center justify-between gap-4 py-2.5">
        <Link
          href="/"
          className="flex flex-col gap-1 rounded transition-opacity hover:opacity-80"
        >
          <Logotipo altura={30} prioridade />
          <span className="text-meta leading-none text-tinta-fraca">
            {site.nome}
          </span>
        </Link>

        <a
          href={site.empresa.site}
          className="hidden shrink-0 text-corpo-sm text-tinta-media underline decoration-linha underline-offset-4 transition-colors hover:text-link hover:decoration-current sm:inline"
        >
          Site institucional
        </a>
      </div>
    </header>
  );
}
