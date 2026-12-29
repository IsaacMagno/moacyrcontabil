import Cabecalho from "@/components/site/Cabecalho";
import { metadataSites } from "../../helpers/metadata";

export const metadata = metadataSites;

const Sites = [
  {
    nome: "Caixa Econômica Federal",
    link: "https://www.caixa.gov.br/Paginas/home-caixa.aspx",
  },
  {
    nome: "CADIN – Estadual",
    link: "https://www.fazenda.sp.gov.br/cadin_estadual/pages/publ/cadin.aspx",
  },
  {
    nome: "CRCE – Certificado de Regularidade Cadastral de Entidades",
    link: "http://www.cadastrodeentidades.sp.gov.br/CertificadoPublico.aspx",
  },
  {
    nome: "Como emitir uma nota fiscal",
    link: "https://www.sitecontabil.com.br/notasfiscais",
  },
  {
    nome: "Calendário de Obrigações",
    link: "https://www.sitecontabil.com.br/agendas_obrigacoes",
  },
  {
    nome: "e-CAC Receita Federal",
    link: "https://cav.receita.fazenda.gov.br/autenticacao/login/index",
  },
  {
    nome: "Índices Econômicos",
    link: "https://www.portalbrasil.net/",
  },
  {
    nome: "MEI – Microempreendedor Individual",
    link: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor/quero-ser-mei",
  },
  {
    nome: "Nota Fiscal Paulista",
    link: "https://www.nfp.fazenda.sp.gov.br/login.aspx?ReturnUrl=%2F",
  },
  {
    nome: "Nota Fiscal Eletrônica",
    link: "https://www.nfe.fazenda.gov.br/portal/principal.aspx",
  },
  {
    nome: "Previdência Social",
    link: "https://www.gov.br/previdencia/pt-br",
  },
  {
    nome: "Posto Fiscal Eletrônico",
    link: "https://www3.fazenda.sp.gov.br/CAWEB/Account/Login.aspx/",
  },
  {
    nome: "Receita Federal",
    link: "https://www.gov.br/receitafederal/pt-br",
  },
  {
    nome: "Sped – Sistema Público de Escrituração Digital",
    link: "http://sped.rfb.gov.br/",
  },
  {
    nome: "Sintegra",
    link: "http://www.sintegra.gov.br/",
  },
  {
    nome: "Simples Nacional",
    link: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
  },
  {
    nome: "Tabelas Diversas",
    link: "https://www.sitecontabil.com.br/tabelas_praticas",
  },
];

const CND = [
  {
    nome: "Emissão do CNPJ",
    link: "https://solucoes.receita.fazenda.gov.br/Servicos/cnpjreva/Cnpjreva_Solicitacao.asp",
  },
  {
    nome: "CND Receita Federal / INSS",
    link: "https://servicos.receitafederal.gov.br/servico/certidoes/#/home/cnpj",
  },
  {
    nome: "CND Pessoa Física",
    link: "https://servicos.receitafederal.gov.br/servico/certidoes/#/home/cpf",
  },
  {
    nome: "CND do ITR",
    link: "https://servicos.receitafederal.gov.br/servico/certidoes/#/home/cib",
  },
  {
    nome: "CND do Ibama",
    link: "https://servicos.ibama.gov.br/sicafiext/",
  },
  {
    nome: "CND Prefeitura de Pedreira",
    link: "http://intranet.pedreira.sp.gov.br:5661/servicosweb/home.jsf",
  },
  {
    nome: "CND Estadual",
    link: "https://www10.fazenda.sp.gov.br/CertidaoNegativaDeb/Pages/EmissaoCertidaoNegativa.aspx",
  },
  {
    nome: "CND Estadual Dívida Ativa",
    link: "https://www.dividaativa.pge.sp.gov.br/sc/pages/crda/emitirCrda.jsf",
  },
  {
    nome: "CND do FGTS",
    link: "https://consulta-crf.caixa.gov.br/consultacrf/pages/consultaEmpregador.jsf",
  },
  {
    nome: "CND Trabalhista",
    link: "https://www.tst.jus.br/certidao",
  },
  {
    nome: "CND Falência e Concordata",
    link: "https://esaj.tjsp.jus.br/sco/abrirCadastro.do",
  },
  {
    nome: "Emissão do CCIR",
    link: "https://sncr.serpro.gov.br/ccir/emissao",
  },
];

const Lista = ({ titulo, itens }) => (
  <section>
    <h2 className="mg-h3">{titulo}</h2>
    <ul className="mg-lista-links">
      {itens.map(({ nome, link }) => (
        <li key={nome}>
          <a href={link} target="_blank" rel="noopener noreferrer">
            {nome}
          </a>
        </li>
      ))}
    </ul>
  </section>
);

export default function LinksUteis() {
  return (
    <div className="mg">
      <Cabecalho
        titulo="Links úteis e certidões"
        apoio="Os endereços que a sua empresa mais usa no dia a dia. Todos abrem em outra aba."
      />
      <div className="mg-largura mg-secao mg-duas">
        <Lista titulo="Certidões" itens={CND} />
        <Lista titulo="Sites úteis" itens={Sites} />
      </div>
    </div>
  );
}
