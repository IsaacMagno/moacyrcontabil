import { WhatsappIcon } from "@/components/svgs";
import { MENSAGEM_GERAL, whatsapp } from "@/helpers/empresa";

/** Botão que abre o WhatsApp da Recepção com a mensagem já escrita. */
const BotaoWhats = ({
  children = "Perguntar no WhatsApp",
  mensagem = MENSAGEM_GERAL,
  tom = "escuro",
  ...resto
}) => (
  <a
    href={whatsapp(mensagem)}
    target="_blank"
    rel="noopener noreferrer"
    className={`mg-botao mg-botao-${tom}`}
    {...resto}
  >
    <WhatsappIcon className="mg-botao-icone" aria-hidden="true" />
    {children}
  </a>
);

export default BotaoWhats;
