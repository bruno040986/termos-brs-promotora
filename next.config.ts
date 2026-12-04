import type { NextConfig } from "next";
import path from "node:path";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  // Contêiner (VPS): o Dockerfile liga BUILD_STANDALONE=1. Na Vercel fica desligado
  // para não alterar o formato do build de lá.
  output: process.env.BUILD_STANDALONE === "1" ? "standalone" : undefined,
};

/**
 * Os plugins entram como STRING, não como função importada.
 *
 * O Turbopack exige que as opções passadas a um loader sejam serializáveis, e
 * uma função não é — passar `[rehypeSlug, rehypeSumario]` importados falha o
 * build com "does not have serializable options". Como especificador de
 * módulo, quem resolve e carrega é o próprio bundler.
 *
 * O caminho do plugin local é ABSOLUTO de propósito. O `@next/mdx` resolve o
 * especificador com `require.resolve(caminho, { paths: [this.context] })`, e
 * `this.context` é o diretório do `.mdx` que está sendo compilado — não a raiz
 * do projeto. Um `./src/lib/...` seria procurado dentro de
 * `src/content/documentos/` e não seria encontrado.
 *
 * A ordem importa: `rehype-slug` gera os `id` dos títulos, que é o que faz a
 * âncora por cláusula funcionar, e o sumário lê esses `id` já atribuídos.
 * Invertido, o sumário sai vazio.
 */
const withMDX = createMDX({
  options: {
    /**
     * `remark-gfm` habilita tabela, que NÃO é CommonMark — é extensão do
     * GitHub Flavored Markdown. Sem ele, a tabela de telefones da página de
     * canais oficiais saía renderizada como parágrafo com barras verticais.
     *
     * Ele também transforma e-mail e URL soltos em link automaticamente, o que
     * é bem-vindo nos documentos convertidos: eles citam
     * `denuncia@brspromotora.com.br` no corpo do texto, e agora vira `mailto:`.
     */
    remarkPlugins: [["remark-gfm"]],
    rehypePlugins: [
      ["rehype-slug"],
      [path.resolve(process.cwd(), "src/lib/sumario.mjs")],
    ],
  },
});

export default withMDX(nextConfig);
