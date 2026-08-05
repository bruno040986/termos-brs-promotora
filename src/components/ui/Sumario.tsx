"use client";

import { useEffect, useState } from "react";
import type { ItemSumario } from "@/lib/sumario";

/**
 * Índice do documento.
 *
 * No desktop fica fixo à esquerda; no mobile vira um `<details>` fechado, para
 * não empurrar o texto para baixo da dobra. O item da seção visível ganha
 * destaque — num documento de 30 seções, saber onde se está é metade da
 * navegação.
 *
 * O destaque é enfeite que só existe com JavaScript: sem ele, o índice
 * continua sendo uma lista de links que funciona igual. Por isso nada aqui
 * esconde conteúdo à espera do observer.
 */
export function Sumario({ itens }: { itens: ItemSumario[] }) {
  const ativo = useSecaoVisivel(itens);

  if (itens.length === 0) return null;

  const lista = (
    <ol className="space-y-0.5">
      {itens.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={ativo === item.id ? "location" : undefined}
            className={[
              "block rounded border-l-2 py-1.5 pr-2 text-corpo-sm transition-colors",
              item.nivel === 3 ? "pl-6" : "pl-3",
              ativo === item.id
                ? "border-acento font-medium text-tinta"
                : "border-transparent text-tinta-fraca hover:border-linha hover:text-tinta",
            ].join(" ")}
          >
            {item.texto}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav className="nao-imprimir" aria-label="Sumário do documento">
      <details className="group rounded-lg border border-linha bg-superficie-alt p-4 lg:hidden">
        <summary className="cursor-pointer list-none text-corpo-sm font-semibold text-tinta marker:content-none">
          Sumário
          <span className="ml-2 font-normal text-tinta-fraca">
            ({itens.length} seções)
          </span>
        </summary>
        <div className="mt-3">{lista}</div>
      </details>

      <div className="hidden lg:block">
        <p className="mb-3 text-rotulo uppercase text-tinta-fraca">Sumário</p>
        <div className="max-h-[calc(100vh-11rem)] overflow-y-auto pr-1">
          {lista}
        </div>
      </div>
    </nav>
  );
}

/** Devolve o `id` da seção mais alta ainda visível no topo da janela. */
function useSecaoVisivel(itens: ItemSumario[]): string | null {
  const [ativo, setAtivo] = useState<string | null>(null);

  useEffect(() => {
    if (itens.length === 0) return;

    const alvos = itens
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => e !== null);

    const visiveis = new Set<string>();

    const observer = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) visiveis.add(entrada.target.id);
          else visiveis.delete(entrada.target.id);
        }
        // A ordem de `itens` é a ordem do documento, então o primeiro que
        // estiver visível é o que está no topo da tela.
        const primeiro = itens.find((i) => visiveis.has(i.id));
        if (primeiro) setAtivo(primeiro.id);
      },
      // Faixa estreita logo abaixo do cabeçalho fixo: a seção "ativa" é a que
      // encosta no topo, não a que ocupa mais área.
      { rootMargin: "-88px 0px -70% 0px" },
    );

    alvos.forEach((a) => observer.observe(a));
    return () => observer.disconnect();
  }, [itens]);

  return ativo;
}
