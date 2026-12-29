import { empresa, whatsapp } from "@/helpers/empresa";

const Clientes = () => (
  <section
    id="clientes"
    className="mg-clientes"
    aria-labelledby="titulo-clientes"
  >
    <div className="mg-largura mg-secao mg-duas">
      <div>
        <h2 id="titulo-clientes" className="mg-h2">
          Já é cliente?
        </h2>
        <p className="mg-texto">
          Entre na área do cliente ou fale direto com o setor.
        </p>
        <a
          className="mg-botao mg-botao-amarelo"
          href={empresa.areaDoCliente}
          target="_blank"
          rel="noopener noreferrer"
        >
          Entrar na área do cliente
        </a>
      </div>
      <ul className="mg-setores">
        {empresa.setores.map(({ nome, texto, numero }) => (
          <li key={nome}>
            <a
              href={whatsapp(
                `Olá! Sou cliente e quero falar com o setor ${nome}.`,
                numero,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mg-setores-nome">{nome}</span>
              <span>WhatsApp {texto}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Clientes;
