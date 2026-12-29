import { diferenciais } from "@/helpers/empresa";
import AbrirPeloEndereco from "./AbrirPeloEndereco";
import BotaoWhats from "./BotaoWhats";

/**
 * Os três diferenciais são losangos do logo. Tocar em um faz ele girar e virar
 * a folha com a pergunta e a resposta. São botões de opção nativos, então a
 * cena funciona sem JavaScript e pelas setas do teclado.
 */
const Diferenciais = () => (
  <section
    id="servicos"
    className="mg-diferenciais"
    aria-labelledby="titulo-diferenciais"
  >
    <div className="mg-largura">
      <h2 id="titulo-diferenciais" className="mg-h2">
        Nossos diferenciais
      </h2>
      <p className="mg-diferenciais-dica">Qual destas dúvidas é a sua?</p>
    </div>

    <div
      className="mg-cena"
      role="radiogroup"
      aria-labelledby="titulo-diferenciais"
    >
      <input
        id="os-tres"
        type="radio"
        name="diferencial"
        aria-label="Ver os três"
        defaultChecked
      />
      {diferenciais.map(({ id, nome }) => (
        <input
          key={id}
          id={id}
          type="radio"
          name="diferencial"
          aria-label={nome}
        />
      ))}

      {diferenciais.map(
        ({ id, pergunta, nome, linhas, curta, resposta, mensagem }) => (
          <article key={id} className="mg-peca" data-peca={id}>
            <label className="mg-peca-capa" htmlFor={id}>
              <span className="mg-peca-nome">
                {linhas.map((linha) => (
                  <span key={linha}>{linha} </span>
                ))}
                <span className="mg-peca-curta">
                  {curta.map((linha) => (
                    <span key={linha}>{linha} </span>
                  ))}
                </span>
              </span>
              <span className="mg-peca-lente" aria-hidden="true">
                <span>?</span>
              </span>
            </label>
            <div className="mg-folha">
              <h3>{nome}</h3>
              <p className="mg-folha-pergunta">
                <span className="mg-marca">{pergunta}</span>
              </p>
              <p className="mg-folha-resposta">{resposta}</p>
              <p className="mg-folha-mensagem">
                Sua mensagem já vai escrita: <q>{mensagem}</q>
              </p>
              <BotaoWhats mensagem={mensagem} />
              <label className="mg-folha-fechar" htmlFor="os-tres">
                <svg viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M24 0 48 24 24 48 0 24Z" />
                  <path d="m17.5 17.5 13 13m0-13-13 13" />
                </svg>
                <span className="mg-so-leitor">Voltar aos três</span>
              </label>
            </div>
          </article>
        ),
      )}
    </div>
    <AbrirPeloEndereco />
  </section>
);

export default Diferenciais;
