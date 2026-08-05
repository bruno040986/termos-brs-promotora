/**
 * Tipos do sumário gerado em tempo de build.
 *
 * A implementação do plugin fica em `sumario.mjs`, ao lado — o Turbopack só
 * aceita opções de loader serializáveis, então ele entra no `next.config.ts`
 * como especificador de módulo e é carregado pelo próprio bundler, fora do
 * compilador de TypeScript. Este arquivo existe para que o resto do projeto
 * continue tipado.
 */

export type NivelSumario = 2 | 3;

export interface ItemSumario {
  /** O `id` que o `rehype-slug` atribuiu ao título — destino da âncora. */
  id: string;
  texto: string;
  nivel: NivelSumario;
}
