import ResumeForm from "@/components/layout/ResumeForm";
import Cabecalho from "@/components/site/Cabecalho";
import { metadataCurriculos } from "@/helpers/metadata";

export const metadata = metadataCurriculos;

export default function Curriculos() {
  return (
    <div className="mg">
      <Cabecalho
        titulo="Trabalhe com a gente"
        apoio="Preencha os campos e anexe o seu currículo."
      />
      <div className="mg-largura mg-secao mg-estreita">
        <ResumeForm />
      </div>
    </div>
  );
}
