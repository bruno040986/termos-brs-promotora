import Image from "next/image";
import { site } from "@/content/site";

/**
 * Logotipo institucional da BRS Promotora.
 *
 * Duas artes, uma por tema, trocadas por `prefers-color-scheme` — o manual da
 * marca pede letras pretas em fundo claro e letras brancas em fundo escuro, e o
 * logotipo de letras pretas simplesmente some no navy do tema escuro.
 *
 * As duas ficam no HTML e uma é escondida por CSS, em vez de escolher por
 * JavaScript: assim o logotipo certo aparece já na primeira pintura, sem
 * piscar. O custo é uma imagem a mais baixada, e são 25 KB.
 *
 * Só a versão visível leva `alt`. A escondida fica com `alt=""` para que o
 * leitor de tela não anuncie a marca duas vezes.
 */
export function Logotipo({
  altura = 32,
  prioridade = false,
  className = "",
}: {
  altura?: number;
  prioridade?: boolean;
  className?: string;
}) {
  const { logotipo, organizacao } = site;
  const largura = Math.round((logotipo.largura / logotipo.altura) * altura);
  const comum = "w-auto object-contain";

  return (
    <>
      <Image
        src={logotipo.claro}
        alt={organizacao}
        width={largura}
        height={altura}
        style={{ height: altura }}
        priority={prioridade}
        className={`${comum} dark:hidden ${className}`}
      />
      <Image
        src={logotipo.escuro}
        alt=""
        aria-hidden
        width={largura}
        height={altura}
        style={{ height: altura }}
        priority={prioridade}
        className={`hidden ${comum} dark:block ${className}`}
      />
    </>
  );
}
