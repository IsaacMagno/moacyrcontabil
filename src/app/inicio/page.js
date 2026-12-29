import BoletinsSection from "./boletinsSection";
import Clientes from "@/components/site/Clientes";
import Contato from "@/components/site/Contato";
import Diferenciais from "@/components/site/Diferenciais";
import Servicos from "@/components/site/Servicos";
import Topo from "@/components/site/Topo";
import { metadataInicial } from "@/helpers/metadata";

export const metadata = metadataInicial;

/** Página pronta no servidor, para abrir rápido. */
export const revalidate = 3600;

export default function Inicio() {
  return (
    <>
      <div className="mg">
        <Topo />
        <Diferenciais />
        <Servicos />
      </div>
      <div className="site-wrap">
        <BoletinsSection />
      </div>
      <div className="mg">
        <Clientes />
        <Contato />
      </div>
    </>
  );
}
