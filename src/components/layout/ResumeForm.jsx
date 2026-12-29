"use client";

import { useEffect, useRef } from "react";
import Campo from "@/components/site/Campo";
import EnviarFormulario from "@/components/site/EnviarFormulario";
import { useFormulario } from "@/components/site/useFormulario";
import { PEDIR_DADOS_FAMILIARES } from "@/helpers/empresa";

const CARGOS = ["Trabalhista", "Fiscal", "Contábil", "Auxiliar"];

const VAZIO = {
  name: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  ...(PEDIR_DADOS_FAMILIARES
    ? { maritalStatus: "", age: "", numberChildren: "" }
    : {}),
  technicalFormation: "",
  higherEducation: "",
  practicesComment: "",
  role: "",
  about: "",
  file: null,
};

const ResumeForm = () => {
  const arquivoRef = useRef(null);
  const { dados, setDados, erro, situacao, conferirEmail, enviar, campo } =
    useFormulario(VAZIO, "Resume");

  // Depois do envio o estado volta vazio, e o campo de arquivo acompanha.
  useEffect(() => {
    if (!dados.file && arquivoRef.current) arquivoRef.current.value = "";
  }, [dados.file]);

  return (
    <form className="mg-formulario" onSubmit={enviar} noValidate>
      <h2 className="mg-h3 mg-campo-largo">Seus dados</h2>
      <Campo rotulo="Nome" autoComplete="name" {...campo("name")} />
      <Campo rotulo="Telefone com DDD" tipo="tel" {...campo("phone")} />
      <Campo
        rotulo="E-mail"
        tipo="email"
        autoComplete="email"
        largo
        erro={erro.email}
        onBlur={conferirEmail}
        {...campo("email")}
      />
      <Campo
        rotulo="Endereço"
        autoComplete="street-address"
        {...campo("address")}
      />
      <Campo rotulo="Cidade" autoComplete="address-level2" {...campo("city")} />
      {PEDIR_DADOS_FAMILIARES ? (
        <>
          <Campo rotulo="Estado civil" {...campo("maritalStatus")} />
          <Campo rotulo="Idade" tipo="number" min="0" {...campo("age")} />
          <Campo
            rotulo="Número de filhos"
            tipo="number"
            min="0"
            {...campo("numberChildren")}
          />
        </>
      ) : null}

      <h2 className="mg-h3 mg-campo-largo">Experiência</h2>
      <div className="mg-campo mg-campo-largo">
        <label htmlFor="campo-role">Área que você quer</label>
        <select id="campo-role" {...campo("role")}>
          <option value="" disabled>
            Escolha uma área
          </option>
          {CARGOS.map((cargo) => (
            <option key={cargo}>{cargo}</option>
          ))}
        </select>
      </div>
      <Campo
        rotulo="Formação técnica"
        tipo="area"
        {...campo("technicalFormation")}
      />
      <Campo
        rotulo="Formação superior"
        tipo="area"
        {...campo("higherEducation")}
      />
      <Campo
        rotulo="O que você já fez na área"
        tipo="area"
        {...campo("practicesComment")}
      />
      <Campo rotulo="Por que essa área" tipo="area" {...campo("about")} />
      <div className="mg-campo mg-campo-largo">
        <label htmlFor="campo-file">Currículo em PDF, até 4 MB</label>
        <input
          ref={arquivoRef}
          id="campo-file"
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) =>
            setDados((antes) => ({ ...antes, file: e.target.files[0] ?? null }))
          }
        />
      </div>
      <EnviarFormulario
        nome="Enviar currículo"
        situacao={situacao}
        erro={erro.fields}
        sucesso="Currículo enviado."
      />
    </form>
  );
};

export default ResumeForm;
