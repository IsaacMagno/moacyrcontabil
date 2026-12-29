const icons = "/simbol icon.png";

const pagina = ({ title, description, caminho }) => ({
  title,
  description,
  icons,
  alternates: { canonical: caminho },
  openGraph: {
    title,
    description,
    url: caminho,
    siteName: "Moacyr Nelson Gasparini Contabilidade",
    locale: "pt_BR",
    type: "website",
  },
});

export const metadataInicial = pagina({
  title: "Contabilidade em Pedreira, SP | Moacyr Nelson Gasparini",
  description:
    "Escritório de contabilidade no Centro de Pedreira. Prevenção de riscos com a fiscalização, acompanhamento financeiro e planejamento tributário. Fale pelo WhatsApp.",
  caminho: "/inicio",
});

export const metadataCurriculos = pagina({
  title: "Trabalhe com a gente | Moacyr Nelson Gasparini Contabilidade",
  description:
    "Envie seu currículo para o escritório de contabilidade Moacyr Nelson Gasparini, em Pedreira, SP.",
  caminho: "/curriculos",
});

/** /contato e /servicos repetem partes da página inicial, que é a principal. */
export const metadataContact = pagina({
  title: "Contato | Moacyr Nelson Gasparini Contabilidade",
  description:
    "Endereço, horário, telefone e WhatsApp do escritório no Centro de Pedreira, SP.",
  caminho: "/inicio",
});

export const metadataServices = pagina({
  title: "Serviços | Moacyr Nelson Gasparini Contabilidade",
  description:
    "Prevenção de riscos com a fiscalização, acompanhamento financeiro, planejamento tributário, folha de pagamento e Imposto de Renda em Pedreira, SP.",
  caminho: "/inicio",
});

export const metadataSites = pagina({
  title: "Links úteis e certidões | Moacyr Nelson Gasparini Contabilidade",
  description:
    "Certidões negativas, Receita Federal, Simples Nacional, Nota Fiscal e outros endereços que a sua empresa usa no dia a dia.",
  caminho: "/sites",
});

export const metadataBoletins = pagina({
  title: "Boletins | Moacyr Nelson Gasparini Contabilidade",
  description:
    "Arquivo completo dos boletins informativos da Gasparini Contabilidade.",
  caminho: "/boletins",
});
