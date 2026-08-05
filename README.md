# Central de Termos Legais — BRS Promotora

Fonte única dos documentos legais do grupo BRS, publicada em
`termos.brspromotora.com.br`. Cada documento tem endereço curto e permanente
(`/privacidade`, `/codigo-de-conduta`) e âncora por cláusula, de modo que
qualquer site, contrato, SMS ou e-mail da BRS possa citar um trecho específico.

Fecha a pendência registrada no projeto `ALVO_CONSIG`, cujo rodapé já aponta
para este subdomínio.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 — tokens em `src/app/globals.css`
- MDX via `@next/mdx`, com `rehype-slug` e um plugin próprio de sumário
- `lucide-react` para ícones — única dependência de UI

## Rodando

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run lint
```

## Estrutura

```
src/
  app/
    page.tsx              a central — índice por categoria, com busca
    [documento]/page.tsx  rota única de documento
    atualizacoes/         histórico consolidado de versões
    sitemap.ts robots.ts
  content/
    site.ts               dados institucionais e canais oficiais
    documentos.ts         REGISTRO — metadados de todos os documentos
    documentos/*.mdx      o texto de cada documento, só prosa
  components/             Cabecalho, Rodape, Sumario, SeloStatus, Busca
  lib/
    sumario.mjs           plugin rehype que gera o índice
    sumario.ts            os tipos correspondentes
    formato.ts            datas
docs/extracao/            texto bruto saído dos PDFs, para conferência
```

### Onde mexer

- **Acrescentar ou alterar documento** → `src/content/documentos.ts` + o `.mdx`
- **Dados da empresa, e-mails, domínio** → `src/content/site.ts`
- **Cores, tipografia, espaçamento** → `src/app/globals.css`
- **Aparência do texto dos documentos** → `src/mdx-components.tsx`

Nenhum componente escreve URL ou dado institucional direto no JSX.

**Exceção inevitável:** os `.mdx` são documentos, e citam telefones, e-mails e
links no corpo do texto. `canais-oficiais.mdx` é o caso mais sensível — ele
repete o que está em `site.ts`. Ao trocar um telefone, um e-mail ou o convite da
comunidade, alterar **os dois**. Uma página antifraude que diverge do rodapé do
próprio site é pior do que não existir.

## Canais Oficiais

`/canais-oficiais` é a página de maior valor prático da central: é o endereço
para citar em SMS, assinatura de e-mail e atendimento quando um cliente
desconfia de um contato. Por isso a categoria dela vem primeiro na página
inicial e o link está no rodapé de todas as páginas.

Ela declara afirmações verificáveis que precisam continuar verdadeiras:

1. os únicos e-mails terminam em `@brspromotora.com.br`;
2. os telefones são três, e **só um origina ligação**:

   | Número | Direção | Uso |
   |---|---|---|
   | `(61) 3199-1641` | receptivo | atendimento geral |
   | `(61) 99955-1641` | receptivo por voz; WhatsApp pode iniciar | correspondentes cadastrados; WhatsApp da pós-contratação |
   | `(61) 2099-4449` | **ativo** | único número que liga. Só pós-contratação |

3. **antes da contratação** o contato é sempre receptivo — a confirmação é a
   vídeo chamada que o cliente acessa por link único da Nuvidio, enviado pelo
   correspondente bancário. A BRS não toma iniciativa nesse momento;
4. **depois da contratação**, entre 7 e 60 dias, a BRS pode procurar o cliente
   pelo `(61) 2099-4449` ou pelo WhatsApp `(61) 99955-1641`, para verificar o
   atendimento, pesquisa de satisfação, benefícios do que já foi contratado e
   orientação sobre os canais da instituição financeira. Nunca para vender.
   Exceções à janela: reclamação aberta, retorno pedido pelo cliente, demanda da
   instituição financeira;
5. visita presencial, SMS, RCS e e-mail **nunca** originam contato ativo, em
   nenhum momento;
6. a BRS não recebe valores de quitação antecipada — isso se trata direto com a
   instituição financeira.

Se qualquer uma dessas afirmações deixar de ser verdade na operação, a página
precisa ser corrigida **antes** da mudança entrar em vigor. Uma promessa
antifraude desatualizada treina o cliente a aceitar exatamente o contato que o
golpista usa — foi o que aconteceu na primeira versão desta página, que afirmava
em absoluto que a empresa nunca faz contato ativo.

### Terminologia

Nos documentos redigidos aqui, as contrapartes da BRS são sempre **instituição
financeira**, nunca "banco" — a empresa é correspondente de bancos, financeiras
e fintechs, e "banco" excluiria duas das três. Duas exceções deliberadas:
**"correspondente bancário"**, que é o termo legal da atividade, e a enumeração
das três formas quando o objetivo é justamente distingui-las.

Os cinco documentos de compliance **não seguem essa regra e não devem ser
editados**: são conversão literal de PDFs assinados, e alterar uma palavra
quebra a correspondência com o original. A troca entra na próxima emissão deles.

## Documentos

| Categoria | Documento | Estado |
|---|---|---|
| Segurança e canais oficiais | Canais Oficiais e Segurança contra Fraudes | vigente 05/08/2026 |
| Privacidade e uso | Política de Privacidade | vigente 05/08/2026 |
| | Termos de Uso | vigente 05/08/2026 |
| | Política de Cookies | vigente 05/08/2026 |
| LGPD e titular | Programa de Privacidade e LGPD | vigente 05/08/2026 |
| | Portal do Titular de Dados | vigente 05/08/2026 |
| | Política de Retenção e Descarte | vigente 05/08/2026 |
| Compliance | Código de Ética e Conduta | vigente 01/02/2026 |
| | Política de Integridade e Anticorrupção | vigente 01/02/2026 |
| | Política de PLD/FT | vigente 01/02/2026 |
| | Canal de Denúncias | vigente 01/02/2026 |
| | Política de Segurança da Informação | vigente 01/02/2026 |

Os doze documentos estão **vigentes**. Os cinco de compliance desde 01/02/2026,
data declarada no próprio texto; os sete restantes desde 05/08/2026, quando
foram aprovados.

O registro ainda suporta o estado **`minuta`**, para documento novo que entre
antes de aprovado: a página exibe aviso em destaque, fica fora do sitemap e sai
`noindex` mesmo com a indexação global ligada. Hoje nenhum documento está nesse
estado.

### Documento deliberadamente não publicado

O **Procedimento de Análise de PLD/FT, PEP e Monitoramento** existe em
`COMPLIANCE/` mas não virou página. Ele detalha sinais de alerta, faixas de
classificação de risco e as ferramentas de monitoramento — publicar entrega o
mapa de como escapar dos controles. A Política de PLD/FT, que é o compromisso
institucional, está publicada.

Não recolocar esse documento no registro sem decisão expressa do compliance.

## Conversão dos PDFs

Os cinco documentos de compliance foram convertidos dos PDFs originais, que
usam fontes com subset e não permitem copiar e colar. Os scripts de extração e
conversão ficaram no diretório de trabalho da sessão, e o texto bruto resultante
está em `docs/extracao/` para conferência.

Três armadilhas do formato, registradas porque voltarão se os PDFs forem
reemitidos:

1. **Cada palavra vai em seu próprio bloco `BT`**, e a posição real está na
   matriz `cm`, não no `Tm`. Ler só o `Tm` põe o documento inteiro numa linha.
2. **Nem todo cabeçalho repetido está em fonte grande.** Nos documentos 3 e 5 o
   título corrido aparece no mesmo corpo dos títulos de seção. O que separa
   título real de cabeçalho é a numeração.
3. **A linha de contato do rodapé sai na mesma fonte e corpo do texto normal**,
   e vazou para dentro da seção 17 da Política de Segurança da Informação até
   existir uma regra por conteúdo. A conferência que compara o Markdown com o
   PDF *já filtrado* não pega isso — é circular. A conferência que pega é a que
   lista o que foi descartado.

### Defeito encontrado no documento de origem

Na **Política de Recebimento e Tratamento de Denúncias**, o título
"20. Encaminhamento e conclusão" está em peso normal no PDF, e não em negrito
como todos os outros. A conversão o promove a título; vale corrigir no arquivo
original na próxima emissão.

## Pendências

| # | Item | Bloqueia |
|---|---|---|
| 1 | Trazer para `COMPLIANCE/` os PDFs já reemitidos sem a cláusula de uso interno, e publicá-los em `public/documentos/` | O botão "Baixar PDF" em cada página de compliance |
| 2 | DNS de `termos.brspromotora.com.br` apontado para a Vercel | Publicação |
| 3 | Confirmar se a BRS usa token de formalização no fluxo de consignado | Página `/token-e-seguranca`, ainda não criada |
| 4 | Confirmar se existe API para parceiros | Página `/tokens-de-api`, ainda não criada |
| 5 | Inventário de cookies dos demais canais da BRS | A Política de Cookies descreve categorias, mas não lista os cookies de cada site |
| 6 | Confirmar transferência internacional de dados | A Política de Privacidade trata a hipótese de forma condicional |
| 7 | Arte 1200×630 para `og:image` | Prévia de compartilhamento |

### Divergências de dado encontradas no levantamento

- **CNPJ**: `54.303.453/0001-16` é o valor correto — confere pelos dígitos
  verificadores e é o impresso nos seis PDFs assinados. Durante o levantamento
  circularam também `54.303.353/0001-16` e `54.303.453/0001-36`, ambos
  inválidos. O projeto `ALVO_CONSIG` está com o `-36` e precisa ser corrigido.
- **Endereço**: os PDFs de compliance dizem "Centro Comercial Tropical"; o dado
  informado para este projeto diz "Edifício Comercial Tropical". Adotado o
  segundo. Vale uniformizar na próxima emissão dos PDFs.
- **Telefone**: o publicado aqui é o `(61) 3199-1641`, linha pós-paga de
  atendimento geral adquirida em agosto de 2026. O `(61) 99955-1641`, que
  aparece no rodapé dos PDFs de compliance, é o **suporte a parceiros** e fica
  fora dos canais públicos por decisão do Bruno — não republicar, e trocar na
  próxima emissão dos PDFs.

## Indexação

Desligada por padrão. O `robots.txt` bloqueia o site inteiro e todas as páginas
saem com `noindex`.

Para liberar, definir `NEXT_PUBLIC_INDEXAVEL=true`. Com os documentos já
aprovados, o único requisito que falta é o DNS no ar com certificado válido.

Se algum dia entrar um documento em estado de minuta, ele continua bloqueado
individualmente mesmo com a variável ligada.

## Cookies

Esta central **não grava nenhum cookie**: são páginas de texto, sem login, sem
preferência a guardar e sem analytics. Por isso não há banner — pedir
consentimento para nada é teatro de conformidade, e a Política de Cookies
publicada aqui afirma exatamente isso. Se um dia entrar medição, a política
precisa ser atualizada **antes**, e o banner passa a acompanhá-la.

## Identidade visual

O degradê institucional foi **medido nos pixels da arte do logotipo**, não
copiado do manual — que é inconsistente consigo mesmo: os hexadecimais que ele
imprime (`#FF2D6D → #8A2BE2 → #2D7CFF`) não batem com os pixels do próprio
swatch dele, e nenhum dos dois bate com os arquivos de logotipo.

Os seis arquivos oficiais concordam entre si dentro de 1 a 2 níveis por canal:
**`#D8273E → #566FF9`**, a 70 graus. Os valores vivem em `--brand-g1` a
`--brand-g6` no `globals.css`.

Vale o mesmo precedente firmado no Alvo Consig em 26/07/2026: quando manual e
arte divergem, a arte manda.

## Material interno

`COMPLIANCE/`, `BRS Promotora/` e `docs/extracao/` estão no `.gitignore`. Os
PDFs de origem se declaram de uso interno e restrito; o que é público é o texto
convertido em `src/content/documentos/`.
