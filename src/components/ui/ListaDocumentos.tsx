"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, FileText } from "lucide-react";
import type { Categoria } from "@/content/documentos";
import { dataCurta } from "@/lib/formato";

/**
 * O índice da central.
 *
 * Recebe só dados simples: o registro guarda uma função `conteudo` que carrega
 * o MDX, e função não atravessa a fronteira servidor/cliente. O que chega aqui
 * é o recorte serializável, montado na página.
 */

export interface ItemLista {
  slug: string;
  tituloCurto: string;
  resumo: string;
  categoria: Categoria;
  status: "vigente" | "minuta";
  atualizadoEm: string | null;
  palavrasChave: readonly string[];
}

export interface GrupoCategoria {
  categoria: Categoria;
  rotulo: string;
  descricao: string;
}

/**
 * Sem acento e em minúsculas: quem digita "denuncia" tem de achar "denúncia".
 *
 * Usa a propriedade Unicode Diacritic em vez de uma faixa de codepoints. A
 * faixa equivalente exigiria escrever os caracteres combinantes no arquivo:
 * eles são invisíveis no editor e somem em qualquer ferramenta que normalize
 * o texto.
 */
function dobra(s: string): string {
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function ListaDocumentos({
  itens,
  grupos,
}: {
  itens: ItemLista[];
  grupos: GrupoCategoria[];
}) {
  const [termo, setTermo] = useState("");

  const filtrados = useMemo(() => {
    const busca = dobra(termo.trim());
    if (busca === "") return itens;
    return itens.filter((i) =>
      dobra(
        [i.tituloCurto, i.resumo, ...i.palavrasChave].join(" "),
      ).includes(busca),
    );
  }, [itens, termo]);

  const vazio = filtrados.length === 0;

  return (
    <>
      <div className="nao-imprimir relative mt-8 max-w-md">
        <Search
          size={17}
          aria-hidden
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-tinta-fraca"
        />
        <input
          type="search"
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          placeholder="Buscar por assunto — cookies, denúncia, dados..."
          aria-label="Buscar documento"
          className="w-full rounded-lg border border-linha bg-superficie py-2.5 pl-10 pr-4 text-corpo-sm text-tinta placeholder:text-tinta-fraca focus:border-link focus:outline-none"
        />
      </div>

      {vazio && (
        <p className="mt-10 text-corpo text-tinta-media">
          Nenhum documento corresponde a{" "}
          <strong className="font-semibold text-tinta">{termo}</strong>. Se você
          procura algo que deveria estar aqui, escreva para o Encarregado — o
          endereço está no rodapé.
        </p>
      )}

      <div className="mt-12 space-y-14">
        {grupos.map((grupo) => {
          const doGrupo = filtrados.filter(
            (i) => i.categoria === grupo.categoria,
          );
          if (doGrupo.length === 0) return null;

          return (
            <section key={grupo.categoria} aria-labelledby={grupo.categoria}>
              <h2
                id={grupo.categoria}
                className="text-secao text-tinta"
              >
                {grupo.rotulo}
              </h2>
              <p className="mt-1.5 max-w-leitura text-corpo-sm text-tinta-media">
                {grupo.descricao}
              </p>

              <ul className="mt-6 border-t border-linha">
                {doGrupo.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/${item.slug}`}
                      className="group flex gap-4 border-b border-linha py-5 transition-colors hover:bg-superficie-alt"
                    >
                      <FileText
                        size={18}
                        aria-hidden
                        className="mt-0.5 shrink-0 text-tinta-fraca transition-colors group-hover:text-acento"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="font-[family-name:var(--font-titulo)] font-semibold text-tinta">
                            {item.tituloCurto}
                          </span>
                          {item.status === "minuta" && (
                            <span className="rounded border border-aviso-linha bg-aviso-fundo px-1.5 py-0.5 text-rotulo uppercase text-aviso">
                              Minuta
                            </span>
                          )}
                        </span>
                        <span className="mt-1 block text-corpo-sm text-tinta-media">
                          {item.resumo}
                        </span>
                        {item.atualizadoEm && (
                          <span className="mt-1.5 block text-meta text-tinta-fraca">
                            Atualizado em{" "}
                            <time dateTime={item.atualizadoEm}>
                              {dataCurta(item.atualizadoEm)}
                            </time>
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
