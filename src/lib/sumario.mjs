/**
 * Plugin rehype que gera o sumário de cada documento a partir dos títulos.
 *
 * Vive em `.mjs`, e não em `.ts`, por exigência do Turbopack: ele só aceita
 * opções de loader serializáveis, então o plugin não pode ser passado como
 * função no `next.config.ts` — entra como especificador de módulo, e quem o
 * carrega é o próprio bundler, sem passar pelo compilador de TypeScript.
 * Os tipos correspondentes ficam em `sumario.ts`, ao lado.
 *
 * Roda DEPOIS do `rehype-slug` e lê o `id` que ele atribuiu, em vez de
 * recalcular o slug e arriscar divergir. Se as duas implementações
 * discordassem em um acento, o link do sumário apontaria para o nada.
 *
 * Ao final acrescenta ao módulo MDX um `export const sumario`, de modo que a
 * página importe o índice junto com o conteúdo:
 *
 *   const { default: Conteudo, sumario } = await doc.conteudo();
 */

import { visit } from "unist-util-visit";

/** Texto visível de um título, ignorando ênfase, código e links dentro dele. */
function textoDe(no) {
  if (no.type === "text") return no.value ?? "";
  if (!no.children) return "";
  return no.children.map(textoDe).join("");
}

/** Converte um valor JS simples na árvore estree equivalente. */
function comoEstree(valor) {
  if (Array.isArray(valor)) {
    return { type: "ArrayExpression", elements: valor.map(comoEstree) };
  }
  if (valor !== null && typeof valor === "object") {
    return {
      type: "ObjectExpression",
      properties: Object.entries(valor).map(([chave, v]) => ({
        type: "Property",
        method: false,
        shorthand: false,
        computed: false,
        kind: "init",
        key: { type: "Identifier", name: chave },
        value: comoEstree(v),
      })),
    };
  }
  return { type: "Literal", value: valor };
}

export default function rehypeSumario() {
  return (arvore) => {
    const itens = [];

    visit(arvore, "element", (no) => {
      if (no.tagName !== "h2" && no.tagName !== "h3") return;

      const id = no.properties?.id;
      if (typeof id !== "string" || id === "") return;

      const texto = textoDe(no).trim();
      if (texto === "") return;

      itens.push({ id, texto, nivel: no.tagName === "h2" ? 2 : 3 });
    });

    arvore.children = arvore.children ?? [];
    arvore.children.push({
      type: "mdxjsEsm",
      value: "",
      data: {
        estree: {
          type: "Program",
          sourceType: "module",
          body: [
            {
              type: "ExportNamedDeclaration",
              specifiers: [],
              source: null,
              declaration: {
                type: "VariableDeclaration",
                kind: "const",
                declarations: [
                  {
                    type: "VariableDeclarator",
                    id: { type: "Identifier", name: "sumario" },
                    init: comoEstree(itens),
                  },
                ],
              },
            },
          ],
        },
      },
    });
  };
}
