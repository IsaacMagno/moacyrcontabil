import { topo } from "@/helpers/empresa";
import BotaoWhats from "./BotaoWhats";
import Losango from "./Losango";

const Topo = () => {
  const { frases, apoio } = topo;

  return (
    <section className="mg-topo" aria-labelledby="titulo-topo">
      <div className="mg-largura mg-topo-grade">
        <div className="mg-topo-texto">
          <h1 id="titulo-topo">
            {frases.map((linhas) => (
              <span key={linhas[0]}>
                {linhas.map((linha) => (
                  <span key={linha}>{linha} </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mg-topo-apoio">{apoio}</p>
          <div className="mg-topo-acoes">
            <BotaoWhats data-acao-topo="" />
            <a className="mg-link" href="#servicos">
              Ver os três diferenciais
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
