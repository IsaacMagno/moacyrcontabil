import Cabecalho from "@/components/site/Cabecalho";
import Perguntas from "@/components/site/Perguntas";
import Servicos from "@/components/site/Servicos";
import { metadataServices } from "@/helpers/metadata";

export const metadata = metadataServices;

export default function PaginaServicos() {
  return (
    <div className="mg">
      <Cabecalho titulo="Serviços" />
      <Perguntas />
      <Servicos />
    </div>
  );
}
