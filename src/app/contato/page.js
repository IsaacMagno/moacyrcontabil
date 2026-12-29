import Cabecalho from "@/components/site/Cabecalho";
import Clientes from "@/components/site/Clientes";
import Contato from "@/components/site/Contato";
import { metadataContact } from "@/helpers/metadata";

export const metadata = metadataContact;

export default function PaginaContato() {
  return (
    <div className="mg">
      <Cabecalho titulo="Contato" />
      <Contato />
      <Clientes />
    </div>
  );
}
