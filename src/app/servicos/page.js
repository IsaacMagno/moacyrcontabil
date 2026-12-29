import Cabecalho from "@/components/site/Cabecalho";
import Diferenciais from "@/components/site/Diferenciais";
import Servicos from "@/components/site/Servicos";
import { metadataServices } from "@/helpers/metadata";

export const metadata = metadataServices;

export default function PaginaServicos() {
  return (
    <div className="mg">
      <Cabecalho titulo="Serviços" />
      <Diferenciais />
      <Servicos />
    </div>
  );
}
