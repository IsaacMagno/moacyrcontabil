import { WhatsappIcon } from "@/components/svgs";
import { outrosServicos, whatsapp } from "@/helpers/empresa";
import { serviceSectionText } from "@/helpers/servicesSectionText";

const Servicos = () => (
  <section
    id="todos-os-servicos"
    className="mg-servicos"
    aria-labelledby="titulo-servicos"
  >
    <div className="mg-largura mg-secao">
      <h2 id="titulo-servicos" className="mg-h2">
        Também resolvemos
      </h2>
      <ul className="mg-servicos-lista">
        {outrosServicos.map(({ nome, mensagem }) => (
          <li key={nome}>
            <a
              href={whatsapp(mensagem)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mg-servicos-nome">{nome}</span>
              <span className="mg-servicos-acao">
                <WhatsappIcon aria-hidden="true" />
                Perguntar
              </span>
            </a>
          </li>
        ))}
      </ul>

      <details className="mg-areas">
        <summary>Ver a lista completa por área</summary>
        <div className="mg-areas-grade">
          {serviceSectionText.map(({ title, list }) => (
            <section key={title}>
              <h3>{title}</h3>
              <ul>
                {list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </details>
    </div>
  </section>
);

export default Servicos;
