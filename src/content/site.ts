/**
 * Configuração central do site.
 *
 * REGRA: nenhum componente escreve URL, telefone, e-mail ou dado empresarial
 * direto no JSX. Tudo passa por aqui.
 *
 * Campos `null` são PENDÊNCIAS reais — ainda não informadas. A UI trata `null`
 * como "não configurado" e simplesmente não renderiza o item. Nunca inventar um
 * valor plausível só para preencher: numa central de termos legais, um dado
 * institucional errado é o próprio produto saindo defeituoso.
 */

/** Valor ainda não informado. */
export type Pendente = null;

export const site = {
  nome: "Central de Termos Legais e Políticas",
  organizacao: "BRS Promotora",

  /**
   * Logotipo institucional, nas duas versões que o manual da marca prevê:
   * letras pretas para fundo claro, letras brancas para fundo escuro. A troca é
   * por `prefers-color-scheme`, não por script — o logotipo aparece certo já na
   * primeira pintura, sem piscar.
   */
  logotipo: {
    claro: "/brand/brs-logo-claro.png",
    escuro: "/brand/brs-logo-escuro.png",
    largura: 449,
    altura: 110,
  },

  /** Domínio de produção — define canonical e URLs absolutas de Open Graph. */
  dominio: "https://termos.brspromotora.com.br" as string | Pendente,

  seo: {
    titulo: "Central de Termos Legais e Políticas | BRS Promotora",
    descricao:
      "Políticas, termos e documentos de compliance da BRS Promotora de Vendas Ltda. Privacidade, LGPD, cookies, ética e conduta, PLD/FT, integridade e segurança da informação.",
  },

  /**
   * Dados empresariais.
   *
   * CNPJ conferido pelos dígitos verificadores e batido contra os seis PDFs de
   * compliance assinados, que imprimem o mesmo número no cabeçalho. O valor
   * 54.303.353/0001-16, cogitado durante o levantamento, é inválido — o
   * primeiro dígito verificador daquela raiz seria 9, não 1.
   */
  empresa: {
    razaoSocial: "BRS Promotora de Vendas Ltda",
    cnpj: "54.303.453/0001-16",

    /**
     * Uma linha por elemento, na ordem em que aparecem no rodapé.
     *
     * O endereço fica quebrado como num envelope, e não corrido: é assim que
     * se lê um endereço, e o rodapé é justamente o que sai impresso junto com
     * o documento.
     */
    endereco: [
      "Quadra 07 Bloco B Sala 105",
      "Edifício Comercial Tropical",
      "Valparaíso I - Etapa A",
      "Valparaíso de Goiás/GO",
      "CEP: 72.876-021",
    ] as readonly string[],

    /**
     * Atendimento geral, administrativo e comercial. Linha pós-paga adquirida
     * em agosto de 2026. Receptivo por voz e por WhatsApp — nunca origina
     * ligação; para isso existe `canais.telefoneAtivo`.
     *
     * O (61) 99955-1641, que aparece no rodapé dos PDFs de compliance, é o
     * atendimento a correspondentes cadastrados, não o contato geral. Não usar
     * aqui.
     */
    telefone: "(61) 3199-1641" as string | Pendente,
    site: "https://brspromotora.com.br",
  },

  /**
   * Canais oficiais.
   *
   * `denuncia@` é o canal formal declarado nos documentos de compliance —
   * a Política de Recebimento e Tratamento de Denúncias descreve inclusive o
   * controle de acesso à caixa. Não substituir por formulário sem alterar
   * aquele documento junto.
   */
  canais: {
    encarregado: {
      nome: "Bruno Rodrigues da Silva",
      cargo: "Encarregado pelo Tratamento de Dados Pessoais",
      email: "dpo@brspromotora.com.br",
    },
    comercial: "contato@brspromotora.com.br",
    denuncias: "denuncia@brspromotora.com.br",

    /** Domínio dos únicos e-mails oficiais. Qualquer outro é fraude. */
    dominioEmail: "@brspromotora.com.br",

    /**
     * Correspondentes cadastrados. Não é o contato geral. Atende por voz e por
     * WhatsApp, e as duas direções diferem:
     *
     *   voz      — receptivo. Nenhuma ligação da BRS parte deste número.
     *   WhatsApp — recebe, e também pode INICIAR conversa, mas apenas na
     *              pós-contratação.
     *
     * A distinção não é preciosismo: a página de canais oficiais afirma que o
     * único número que origina ligação é o `telefoneAtivo`. Se este aqui
     * passar a ligar, aquela afirmação vira mentira e ensina o cliente a
     * aceitar justamente a ligação que o golpista faz.
     */
    telefoneCorrespondentes: "(61) 99955-1641" as string | Pendente,

    /**
     * Único número que a BRS Promotora usa para ORIGINAR ligações.
     *
     * Linha interna, usada só no contato de pós-contratação — entre 7 e 60 dias
     * após a operação, para verificar o atendimento do correspondente, pesquisa
     * de satisfação e orientação sobre os canais da instituição financeira.
     * Nunca para vender.
     *
     * Não entra no rodapé: não é canal de atendimento receptivo, e publicá-lo
     * como se fosse levaria o cliente a ligar para um número que não atende.
     */
    telefoneAtivo: "(61) 2099-4449" as string | Pendente,

    /**
     * Única comunidade oficial da empresa.
     *
     * Link de convite do WhatsApp pode ser revogado ou rotacionado pelo
     * administrador do grupo. Se isso acontecer, esta entrada e o texto de
     * `documentos/canais-oficiais.mdx` precisam ser atualizados juntos — uma
     * página antifraude que aponta para um convite morto ensina o leitor a
     * desconfiar da fonte errada.
     */
    comunidade: {
      nome: "BRS Promotora - Comunidade",
      url: "https://chat.whatsapp.com/Ezc9cN1VdFQFnXznUvcCDo",
    },

    /** Plataforma da vídeo chamada de formalização. Canal receptivo. */
    plataformaFormalizacao: "Nuvidio",
  },
} as const;

/**
 * Identificação legal completa, uma linha por elemento.
 *
 * Razão social, CNPJ, endereço e telefone num bloco só — é o conjunto mínimo
 * que identifica quem se obrigou pelos documentos, e faz sentido junto.
 */
export function identificacaoLegal(): string[] {
  const { razaoSocial, cnpj, endereco, telefone } = site.empresa;
  return [
    razaoSocial,
    `CNPJ ${cnpj}`,
    ...endereco,
    ...(configurado(telefone) ? [telefone] : []),
  ];
}

/** true quando o valor foi informado e pode virar link ou texto de verdade. */
export function configurado<T>(valor: T | Pendente): valor is T {
  return valor !== null && valor !== undefined && valor !== "";
}

/**
 * Indexação é opt-in explícito via `NEXT_PUBLIC_INDEXAVEL=true`.
 *
 * O padrão é seguro — não indexa. Ligar só quando duas coisas forem verdade:
 * o DNS de termos.brspromotora.com.br estiver no ar com certificado válido, E
 * os documentos tiverem saído do estado de minuta. Uma minuta jurídica indexada
 * pelo Google é pior do que nenhuma página.
 */
export const indexavel =
  configurado(site.dominio) && process.env.NEXT_PUBLIC_INDEXAVEL === "true";
