import { diferenciais } from "@/helpers/empresa";
import AbrirPeloEndereco from "./AbrirPeloEndereco";
import BotaoWhats from "./BotaoWhats";

/**
 * Os três diferenciais na forma de perguntas. Usa <details>, então abre e
 * fecha sem JavaScript e pelo teclado.
 */
const Perguntas = () => (
  <section
    id="servicos"
    className="mg-perguntas"
    aria-labelledby="titulo-perguntas"
  >
    <div className="mg-largura mg-secao">
      <p className="mg-sobre">Nossos diferenciais</p>
      <h2 id="titulo-perguntas" className="mg-h2">
        Qual destas perguntas é a sua?
      </h2>

      <div className="mg-perguntas-lista">
        {diferenciais.map(({ id, pergunta, nome, resposta, mensagem }, i) => (
          <details key={id} id={id} name="diferenciais" open={i === 0}>
            <summary>
              <span className="mg-pino" aria-hidden="true" />
              <h3>
                <span className="mg-marca">{pergunta}</span>
              </h3>
            </summary>
            <div className="mg-folha">
              <div>
                <h4>{nome}</h4>
                <p className="mg-folha-resposta">{resposta}</p>
              </div>
              <div className="mg-folha-acao">
                <p>
                  Sua mensagem já vai escrita:
                  <q>{mensagem}</q>
                </p>
                <BotaoWhats mensagem={mensagem} />
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
    <AbrirPeloEndereco />
  </section>
);

export default Perguntas;
