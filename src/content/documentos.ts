/**
 * Registro dos documentos da central.
 *
 * É a fonte única para a página inicial, a rota de documento, a busca, a
 * página de atualizações e o sitemap. Tudo que essas telas precisam saber
 * SEM abrir o texto — título, resumo, versão, categoria — vive aqui; o texto
 * em si fica nos `.mdx` e só é carregado quando a página do documento monta.
 *
 * O corpo entra por import explícito, e não por `import(`./documentos/${slug}.mdx`)`.
 * Template literal dentro de import vira mágica de bundler: quebra em silêncio
 * no build e não tem tipo. Assim, um arquivo que falte é erro de compilação.
 */

import type { ComponentType } from "react";
import type { ItemSumario } from "@/lib/sumario";

export type Categoria = "seguranca" | "nucleo" | "lgpd" | "compliance";

/**
 * `vigente` — aprovado e em vigor.
 * `minuta`  — redigido, aguardando revisão jurídica. A página avisa em
 *             destaque e nunca é indexada.
 */
export type Status = "vigente" | "minuta";

export interface Versao {
  versao: string;
  /** ISO (AAAA-MM-DD). Formatado na exibição, nunca guardado formatado. */
  data: string;
  resumo: string;
}

export interface ModuloDocumento {
  default: ComponentType;
  /** Injetado em tempo de build pelo plugin em `@/lib/sumario`. */
  sumario: ItemSumario[];
}

export interface Documento {
  slug: string;
  titulo: string;
  /** Para trilha, aba do navegador e cartão da central. */
  tituloCurto: string;
  resumo: string;
  categoria: Categoria;
  status: Status;
  versao: string;
  /** ISO, ou `null` enquanto for minuta sem aprovação. */
  vigenteDesde: string | null;
  historico: readonly Versao[];
  /** Alimenta a busca da central. Sinônimos e termos que o leitor digitaria. */
  palavrasChave: readonly string[];
  conteudo: () => Promise<ModuloDocumento>;
  /**
   * PDF assinado em `public/documentos/`. Fica `null` até os arquivos serem
   * reemitidos sem a cláusula de uso interno — não se linka um PDF que diz
   * "proibida sua reprodução" a partir de uma página pública.
   */
  pdf: string | null;
}

export const categorias: Record<
  Categoria,
  { rotulo: string; descricao: string }
> = {
  seguranca: {
    rotulo: "Segurança e canais oficiais",
    descricao:
      "Como confirmar que um contato é mesmo da BRS Promotora, e o que a empresa nunca pede.",
  },
  nucleo: {
    rotulo: "Privacidade e uso",
    descricao:
      "Como tratamos seus dados e as regras de uso dos nossos canais digitais.",
  },
  lgpd: {
    rotulo: "LGPD e direitos do titular",
    descricao:
      "Bases legais, prazos de guarda e como exercer os direitos previstos na Lei nº 13.709/2018.",
  },
  compliance: {
    rotulo: "Integridade e compliance",
    descricao:
      "Os documentos que estruturam o Programa de Integridade e Controles Internos da BRS Promotora.",
  },
};

/**
 * Ordem em que as categorias aparecem na central.
 *
 * Segurança vem primeiro de propósito. Quem chega aqui depois de uma ligação
 * suspeita precisa achar a resposta na primeira tela, sem rolar — é o uso mais
 * urgente que esta central tem.
 */
export const ordemCategorias: readonly Categoria[] = [
  "seguranca",
  "nucleo",
  "lgpd",
  "compliance",
];

/**
 * Os cinco documentos de compliance entraram em vigor em 01/02/2026, data
 * declarada no próprio texto de cada um ("Esta política entra em vigor em 01
 * de fevereiro de 2026"). Nenhum deles traz numeração de versão, então todos
 * começam em 1.0.
 */
export const documentos: readonly Documento[] = [
  {
    slug: "canais-oficiais",
    titulo: "Canais Oficiais e Segurança contra Fraudes",
    tituloCurto: "Canais Oficiais",
    resumo:
      "Todos os e-mails, telefones e canais que a BRS Promotora usa, quando a empresa entra em contato e quando não entra, e o que ela nunca pede. Confira aqui antes de responder a qualquer contato.",
    categoria: "seguranca",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-08-05",
    historico: [
      { versao: "1.0", data: "2026-08-05", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "canais oficiais",
      "golpe",
      "fraude",
      "estelionato",
      "telefone",
      "whatsapp",
      "comunidade",
      "vídeo chamada",
      "nuvidio",
      "formalização",
      "token",
      "senha",
      "pix",
      "é verdade",
      "é golpe",
      "pós-contratação",
      "pesquisa de satisfação",
      "quitação antecipada",
      "antecipar parcelas",
      "ligação",
      "2099",
    ],
    conteudo: () => import("./documentos/canais-oficiais.mdx"),
    pdf: null,
  },
  {
    slug: "privacidade",
    titulo: "Política de Privacidade",
    tituloCurto: "Política de Privacidade",
    resumo:
      "Quais dados pessoais a BRS Promotora trata, para quê, com que fundamento legal, com quem compartilha e por quanto tempo guarda.",
    categoria: "nucleo",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-08-05",
    historico: [
      { versao: "1.0", data: "2026-08-05", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "privacidade",
      "dados pessoais",
      "lgpd",
      "coleta",
      "compartilhamento",
      "biometria",
      "controlador",
    ],
    conteudo: () => import("./documentos/privacidade.mdx"),
    pdf: null,
  },
  {
    slug: "termos-de-uso",
    titulo: "Termos de Uso",
    tituloCurto: "Termos de Uso",
    resumo:
      "Regras de utilização dos sites, sistemas e canais digitais da BRS Promotora — e o que a empresa não faz, como conceder crédito ou garantir aprovação.",
    categoria: "nucleo",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-08-05",
    historico: [
      { versao: "1.0", data: "2026-08-05", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "termos de uso",
      "condições",
      "responsabilidade",
      "golpe",
      "fraude",
      "canais oficiais",
      "propriedade intelectual",
      "foro",
    ],
    conteudo: () => import("./documentos/termos-de-uso.mdx"),
    pdf: null,
  },
  {
    slug: "cookies",
    titulo: "Política de Cookies",
    tituloCurto: "Política de Cookies",
    resumo:
      "O que são cookies, quais são usados nos canais da BRS Promotora e como controlá-los. Esta central não grava nenhum.",
    categoria: "nucleo",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-08-05",
    historico: [
      { versao: "1.0", data: "2026-08-05", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "cookies",
      "rastreamento",
      "navegador",
      "consentimento",
      "banner",
      "publicidade",
      "medição",
    ],
    conteudo: () => import("./documentos/cookies.mdx"),
    pdf: null,
  },
  {
    slug: "lgpd",
    titulo: "Programa de Privacidade e LGPD",
    tituloCurto: "Programa de Privacidade e LGPD",
    resumo:
      "A estrutura por trás da proteção de dados na BRS Promotora: princípios, papéis de controlador e operador, bases legais, governança e o Encarregado.",
    categoria: "lgpd",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-08-05",
    historico: [
      { versao: "1.0", data: "2026-08-05", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "lgpd",
      "encarregado",
      "dpo",
      "controlador",
      "operador",
      "base legal",
      "legítimo interesse",
      "anpd",
      "13.709",
    ],
    conteudo: () => import("./documentos/lgpd.mdx"),
    pdf: null,
  },
  {
    slug: "titular-de-dados",
    titulo: "Portal do Titular de Dados",
    tituloCurto: "Portal do Titular de Dados",
    resumo:
      "Seus direitos sobre os seus dados, como pedir acesso, correção ou eliminação, o que precisamos para atender e em quanto tempo respondemos.",
    categoria: "lgpd",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-08-05",
    historico: [
      { versao: "1.0", data: "2026-08-05", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "direitos do titular",
      "acesso",
      "correção",
      "eliminação",
      "exclusão",
      "portabilidade",
      "revogar consentimento",
      "artigo 18",
    ],
    conteudo: () => import("./documentos/titular-de-dados.mdx"),
    pdf: null,
  },
  {
    slug: "retencao-e-descarte",
    titulo: "Política de Retenção e Descarte de Dados",
    tituloCurto: "Retenção e Descarte de Dados",
    resumo:
      "Por quanto tempo cada informação é guardada, com que fundamento legal, e como é eliminada com segurança quando o prazo termina.",
    categoria: "lgpd",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-08-05",
    historico: [
      { versao: "1.0", data: "2026-08-05", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "retenção",
      "descarte",
      "prazo de guarda",
      "eliminação",
      "anonimização",
      "backup",
      "prescrição",
    ],
    conteudo: () => import("./documentos/retencao-e-descarte.mdx"),
    pdf: null,
  },
  {
    slug: "codigo-de-conduta",
    titulo: "Código de Ética e Conduta",
    tituloCurto: "Código de Ética e Conduta",
    resumo:
      "Princípios, valores e padrões de conduta esperados de todos que atuam em nome, benefício ou interesse da BRS Promotora.",
    categoria: "compliance",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-02-01",
    historico: [
      { versao: "1.0", data: "2026-02-01", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "ética",
      "conduta",
      "valores",
      "conflito de interesses",
      "assédio",
      "brindes",
      "medidas disciplinares",
    ],
    conteudo: () => import("./documentos/codigo-de-conduta.mdx"),
    pdf: null,
  },
  {
    slug: "integridade-e-anticorrupcao",
    titulo: "Política de Integridade e Anticorrupção",
    tituloCurto: "Integridade e Anticorrupção",
    resumo:
      "Regras de prevenção a corrupção, suborno, fraude e conflito de interesses, e a estrutura do Programa de Integridade.",
    categoria: "compliance",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-02-01",
    historico: [
      { versao: "1.0", data: "2026-02-01", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "anticorrupção",
      "suborno",
      "propina",
      "integridade",
      "lei 12.846",
      "agente público",
      "doações",
      "patrocínios",
    ],
    conteudo: () => import("./documentos/integridade-e-anticorrupcao.mdx"),
    pdf: null,
  },
  {
    slug: "pld-ft",
    titulo:
      "Política de Prevenção à Lavagem de Dinheiro e ao Financiamento do Terrorismo",
    tituloCurto: "Prevenção à Lavagem de Dinheiro (PLD/FT)",
    resumo:
      "Princípios e controles adotados para impedir que a BRS Promotora seja usada, direta ou indiretamente, para lavagem de dinheiro ou financiamento do terrorismo.",
    categoria: "compliance",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-02-01",
    historico: [
      { versao: "1.0", data: "2026-02-01", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "pld",
      "pld/ft",
      "lavagem de dinheiro",
      "financiamento do terrorismo",
      "coaf",
      "kyc",
      "pep",
      "listas restritivas",
    ],
    conteudo: () => import("./documentos/pld-ft.mdx"),
    pdf: null,
  },
  {
    slug: "canal-de-denuncias",
    titulo:
      "Política de Recebimento e Tratamento de Denúncias e Comunicações de Irregularidades",
    tituloCurto: "Canal de Denúncias",
    resumo:
      "Como comunicar uma irregularidade, como a denúncia é apurada, e as garantias de sigilo, anonimato e proteção contra retaliação.",
    categoria: "compliance",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-02-01",
    historico: [
      { versao: "1.0", data: "2026-02-01", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "denúncia",
      "canal de denúncias",
      "irregularidade",
      "anônimo",
      "retaliação",
      "apuração",
      "whistleblower",
    ],
    conteudo: () => import("./documentos/canal-de-denuncias.mdx"),
    pdf: null,
  },
  {
    slug: "seguranca-da-informacao",
    titulo: "Política de Segurança da Informação",
    tituloCurto: "Segurança da Informação",
    resumo:
      "Diretrizes e responsabilidades para proteção de informações, dados pessoais, sistemas, acessos, credenciais e documentos.",
    categoria: "compliance",
    status: "vigente",
    versao: "1.0",
    vigenteDesde: "2026-02-01",
    historico: [
      { versao: "1.0", data: "2026-02-01", resumo: "Primeira versão em vigor." },
    ],
    palavrasChave: [
      "segurança da informação",
      "senha",
      "token",
      "credencial",
      "acesso",
      "backup",
      "incidente",
      "vazamento",
      "sigilo",
    ],
    conteudo: () => import("./documentos/seguranca-da-informacao.mdx"),
    pdf: null,
  },
];

export function acharDocumento(slug: string): Documento | undefined {
  return documentos.find((d) => d.slug === slug);
}

export function documentosPorCategoria(categoria: Categoria): Documento[] {
  return documentos.filter((d) => d.categoria === categoria);
}

/** Data da alteração mais recente do documento. */
export function ultimaAtualizacao(doc: Documento): string | null {
  return doc.historico.reduce<string | null>(
    (maior, v) => (maior === null || v.data > maior ? v.data : maior),
    null,
  );
}

/** Todas as versões de todos os documentos, da mais recente para a mais antiga. */
export function historicoConsolidado(): Array<Versao & { doc: Documento }> {
  return documentos
    .flatMap((doc) => doc.historico.map((v) => ({ ...v, doc })))
    .sort((a, b) => b.data.localeCompare(a.data));
}
