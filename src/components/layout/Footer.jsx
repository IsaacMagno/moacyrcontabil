import Link from "next/link";
import AdminLogoGate from "./AdminLogoGate";
import { empresa, paginas } from "@/helpers/empresa";

const Footer = () => {
  const { rua, bairro, cidade, cep } = empresa.endereco;

  return (
    <footer className="mg mg-rodape" data-rodape="">
      <div className="mg-largura mg-rodape-grade">
        <div>
          <AdminLogoGate className="mg-logo mg-logo-rodape" />
          <address>
            {rua}
            <br />
            {bairro}, {cidade}, CEP {cep}
          </address>
          <p>{empresa.horario}</p>
        </div>
        <ul>
          <li>
            <a href={empresa.telefone.link}>{empresa.telefone.texto}</a>
          </li>
          <li>
            <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
          </li>
          <li>
            <a
              href={empresa.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
          <li>
            <a
              href={empresa.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </li>
        </ul>
        <nav aria-label="Rodapé">
          <ul>
            {paginas.map(({ nome, href }) => (
              <li key={href}>
                <Link href={href}>{nome}</Link>
              </li>
            ))}
            <li>
              <a
                href={empresa.areaDoCliente}
                target="_blank"
                rel="noopener noreferrer"
              >
                Área do cliente
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="mg-largura mg-rodape-fim">
        <p>
          &copy; {new Date().getFullYear()} {empresa.nome}
          {empresa.crc ? `. CRC ${empresa.crc}` : null}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
