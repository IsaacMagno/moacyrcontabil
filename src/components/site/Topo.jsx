import { TITULO_ATIVO, TITULOS } from "@/helpers/empresa";
import BotaoWhats from "./BotaoWhats";
import Losango from "./Losango";

const Topo = () => {
  const { linhas, apoio, menor } = TITULOS[TITULO_ATIVO];

  return (
    <section
      className={menor ? "mg-topo mg-topo-menor" : "mg-topo"}
      aria-labelledby="titulo-topo"
    >
      <div className="mg-largura mg-topo-grade">
        <div className="mg-topo-texto">
          <p className="mg-topo-lugar">Contabilidade em Pedreira, SP</p>
          <h1 id="titulo-topo">
            {linhas.map((linha) => (
              <span key={linha}>{linha} </span>
            ))}
          </h1>
          <p className="mg-topo-apoio">{apoio}</p>
          <div className="mg-topo-acoes">
            <BotaoWhats data-acao-topo="" />
            <a className="mg-link" href="#servicos">
              Tenho outra dúvida
            </a>
          </div>
        </div>
        <div className="mg-topo-desenho">
          <Losango />
        </div>
      </div>
    </section>
  );
};

export default Topo;
