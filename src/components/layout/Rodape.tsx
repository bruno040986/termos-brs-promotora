import Link from "next/link";
import { site, identificacaoLegal } from "@/content/site";
import { Logotipo } from "@/components/ui/Logotipo";

/**
 * O rodapé carrega a identificação legal e os três canais oficiais.
 *
 * Ele imprime junto com o documento — de propósito. Uma política impressa sem
 * razão social, CNPJ e canal de contato não identifica quem se obrigou por
 * ela, e é assim que a maioria das pessoas vai arquivar esses textos.
 */
export function Rodape() {
  const { canais } = site;
  const identificacao = identificacaoLegal();

  return (
    <footer className="mt-20 border-t border-linha bg-superficie-alt">
      <div className="container-central py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logotipo altura={34} className="mb-5" />
            <p className="text-rotulo uppercase text-tinta-fraca">
              Responsável pelos documentos
            </p>
            <address className="mt-3 text-corpo-sm not-italic text-tinta-media">
              {identificacao.map((linha, i) => (
                <span
                  key={linha}
                  className={
                    i === 0 ? "block font-semibold text-tinta" : "block"
                  }
                >
                  {linha}
                </span>
              ))}
            </address>
          </div>

          <div>
            <p className="text-rotulo uppercase text-tinta-fraca">
              Proteção de dados
            </p>
            <p className="mt-3 text-corpo-sm text-tinta-media">
              {canais.encarregado.cargo}
            </p>
            <p className="mt-1 text-corpo-sm font-medium text-tinta">
              {canais.encarregado.nome}
            </p>
            <a
              href={`mailto:${canais.encarregado.email}`}
              className="mt-1 inline-block text-corpo-sm text-link underline decoration-link/35 underline-offset-2 hover:text-link-hover hover:decoration-current"
            >
              {canais.encarregado.email}
            </a>
          </div>

          <div>
            <p className="text-rotulo uppercase text-tinta-fraca">
              Outros canais
            </p>
            <ul className="mt-3 space-y-2 text-corpo-sm">
              <li>
                <span className="block text-tinta-media">Denúncias</span>
                <a
                  href={`mailto:${canais.denuncias}`}
                  className="text-link underline decoration-link/35 underline-offset-2 hover:text-link-hover hover:decoration-current"
                >
                  {canais.denuncias}
                </a>
              </li>
              <li>
                <span className="block text-tinta-media">
                  Comercial e atendimento
                </span>
                <a
                  href={`mailto:${canais.comercial}`}
                  className="text-link underline decoration-link/35 underline-offset-2 hover:text-link-hover hover:decoration-current"
                >
                  {canais.comercial}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-linha pt-6 text-meta text-tinta-fraca sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.empresa.razaoSocial}. Documentos publicados em{" "}
            <span className="whitespace-nowrap">termos.brspromotora.com.br</span>
            .
          </p>
          <nav className="nao-imprimir flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/" className="transition-colors hover:text-link">
              Todos os documentos
            </Link>
            <Link
              href="/canais-oficiais"
              className="transition-colors hover:text-link"
            >
              Canais oficiais
            </Link>
            <Link
              href="/atualizacoes"
              className="transition-colors hover:text-link"
            >
              Atualizações
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
