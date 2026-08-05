/**
 * Declara para o TypeScript o export que o plugin de sumário injeta.
 *
 * O `@types/mdx` só tipa o export padrão de um `.mdx` — ele não tem como
 * adivinhar o que os plugins acrescentam. Este arquivo completa a declaração
 * com o `sumario` gerado em `src/lib/sumario.mjs`, e é o que faz
 * `const { default: Conteudo, sumario } = await doc.conteudo()` compilar.
 *
 * Precisa ser um "script", e não um módulo: nenhuma importação de topo. Por
 * isso o tipo vem por `import(...)` embutido. Um `import` no início do arquivo
 * o transformaria em módulo, e a declaração deixaria de valer globalmente.
 */
declare module "*.mdx" {
  export const sumario: import("@/lib/sumario").ItemSumario[];
}
