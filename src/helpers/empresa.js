/**
 * Dados do escritório usados em todo o site. Telefone, endereço e horário
 * mudam só aqui.
 */

/** Título do topo: "fiscalizacao" ou "sessentaAnos". */
export const TITULO_ATIVO = "fiscalizacao";

export const TITULOS = {
  fiscalizacao: {
    linhas: ["O que a fiscalização", "veria na sua", "empresa hoje?"],
    apoio:
      "A gente analisa e mostra em um relatório. São 60 anos cuidando de empresas.",
  },
  sessentaAnos: {
    linhas: [
      "60 anos de contabilidade",
      "em Pedreira. Qual é a",
      "sua dúvida hoje?",
    ],
    menor: true,
    apoio:
      "Pergunte sobre fiscalização, dinheiro da empresa ou regime tributário.",
  },
};

/**
 * Pedir estado civil, idade e número de filhos no currículo.
 * Trocar para false só depois que o cliente concordar.
 */
export const PEDIR_DADOS_FAMILIARES = true;

export const empresa = {
  nome: "Moacyr Nelson Gasparini Contabilidade",
  site: "https://moacyrcontabil.com.br",
  endereco: {
    rua: "Rua Cezira de Queiroz, 474",
    bairro: "Centro",
    cidade: "Pedreira, SP",
    cep: "13920-000",
  },
  horario: "Segunda a sexta, das 7h às 17h",
  email: "atendimento01@moacyrcontabil.com.br",
  telefone: { texto: "(19) 3893-2236", link: "tel:+551938932236" },
  celulares: [
    { texto: "(19) 98903-0762", link: "tel:+5519989030762" },
    { texto: "(19) 98902-3579", link: "tel:+5519989023579" },
  ],
  setores: [
    { nome: "Fiscal", texto: "(19) 3893-5794", numero: "551938935794" },
    { nome: "Contábil", texto: "(19) 3893-5765", numero: "551938935765" },
    { nome: "Trabalhista", texto: "(19) 3893-5774", numero: "551938935774" },
  ],
  areaDoCliente:
    "https://ww3.netcontabil.net.br/moacyrcontabil.com.br/netcontabil/net_login.php",
  instagram: "https://www.instagram.com/moacyrgasparinicontabilidade/",
  facebook: "https://www.facebook.com/moacyrcontabil/",
  mapa: "https://www.google.com/maps?q=Gasparini+Contabilidade+Ltda,+Rua+Cezira+de+Queiroz,+474,+Pedreira+-+SP&z=16&hl=pt-BR&output=embed",
  rota: "https://www.google.com/maps/dir/?api=1&destination=Gasparini+Contabilidade+Ltda,+Rua+Cezira+de+Queiroz,+474,+Pedreira+-+SP",
  /** Aguardando o cliente. Vazio não aparece no site. */
  crc: null,
};

const RECEPCAO = "551938932236";

export const whatsapp = (mensagem, numero = RECEPCAO) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

export const MENSAGEM_GERAL = "Olá! Vim pelo site e quero tirar uma dúvida.";

/** Os três diferenciais, na forma em que o cliente pergunta. */
export const diferenciais = [
  {
    id: "fiscalizacao",
    pergunta: "Tem algo na minha empresa que chame a atenção do Fisco?",
    nome: "Prevenção do Risco de Fiscalização",
    linhas: ["Prevenção", "do Risco de", "Fiscalização"],
    curta: ["Algo chama a", "atenção do Fisco?"],
    resposta:
      "Apresentamos um relatório com as irregularidades da sua empresa que podem chamar a atenção da fiscalização.",
    mensagem:
      "Olá! Vim pelo site. Quero saber se a minha empresa tem algo que chame a atenção da fiscalização. Como funciona o relatório?",
  },
  {
    id: "financeiro",
    pergunta: "Para onde está indo o dinheiro da empresa?",
    nome: "Acompanhamento Financeiro",
    linhas: ["Acompanhamento", "Financeiro"],
    curta: ["Para onde vai", "o dinheiro?"],
    resposta:
      "Assessoria para organizar o financeiro, analisar os resultados e identificar riscos.",
    mensagem:
      "Olá! Vim pelo site. Quero organizar o financeiro da minha empresa e entender os resultados. Como funciona a assessoria?",
  },
  {
    id: "regime",
    pergunta: "Estou no regime tributário certo?",
    nome: "Planejamento Tributário",
    linhas: ["Planejamento", "Tributário"],
    curta: ["Estou no", "regime certo?"],
    resposta:
      "Analisamos os regimes tributários para indicar o mais adequado à sua empresa, dentro da lei.",
    mensagem:
      "Olá! Vim pelo site. Quero saber se a minha empresa está no regime tributário certo. Como funciona a análise?",
  },
];

export const outrosServicos = [
  {
    nome: "Abrir ou encerrar empresa",
    mensagem:
      "Olá! Vim pelo site. Quero ajuda para abrir ou encerrar uma empresa.",
  },
  {
    nome: "Imposto de Renda",
    mensagem: "Olá! Vim pelo site. Quero ajuda com o Imposto de Renda.",
  },
  {
    nome: "Parcelamentos",
    mensagem: "Olá! Vim pelo site. Quero saber sobre parcelamentos.",
  },
  {
    nome: "Folha de pagamento",
    mensagem: "Olá! Vim pelo site. Quero saber sobre a folha de pagamento.",
  },
];

export const paginas = [
  { nome: "Diferenciais", href: "/inicio#servicos" },
  { nome: "Serviços", href: "/inicio#todos-os-servicos" },
  { nome: "Contato", href: "/inicio#contato" },
  { nome: "Links úteis", href: "/sites" },
  { nome: "Currículos", href: "/curriculos" },
];
