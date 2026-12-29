import ContactForm from "@/components/layout/ContactForm";
import { empresa } from "@/helpers/empresa";

const Contato = () => {
  const { rua, bairro, cidade, cep } = empresa.endereco;

  return (
    <section
      id="contato"
      className="mg-contato"
      aria-labelledby="titulo-contato"
    >
      <div className="mg-largura mg-secao">
        <h2 id="titulo-contato" className="mg-h2">
          Onde estamos
        </h2>
        <div className="mg-fachada">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/fachada-960.webp"
            srcSet="/fachada-640.webp 640w, /fachada-960.webp 960w, /fachada-1440.webp 1440w"
            sizes="(min-width: 1248px) 660px, (min-width: 900px) 54vw, 100vw"
            width="1440"
            height="1241"
            loading="lazy"
            decoding="async"
            alt="Fachada do escritório, com o letreiro Moacyr Nelson Gasparini Contabilidade e o número 474"
          />
          <div>
            <address className="mg-endereco">
              <strong>{rua}</strong>
              <span>
                {bairro}, {cidade}, CEP {cep}
              </span>
            </address>
            <p className="mg-texto">{empresa.horario}</p>
            <ul className="mg-telefones">
              {[empresa.telefone, ...empresa.celulares].map(
                ({ texto, link }) => (
                  <li key={link}>
                    <a href={link}>{texto}</a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
        <div className="mg-duas">
          <div className="mg-onde">
            <iframe
              className="mg-mapa"
              title="Mapa com o endereço do escritório"
              src={empresa.mapa}
              loading="lazy"
            />
            <a
              className="mg-link"
              href={empresa.rota}
              target="_blank"
              rel="noopener noreferrer"
            >
              Traçar rota no Google Maps
            </a>
          </div>
          <div>
            <h3 className="mg-h3">Prefere escrever?</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contato;
