"use client";

import { useState } from "react";
import { handleClick } from "@/app/utils/handleClick";
import { validateEmail } from "@/app/utils/validateEmail";

/** Estado e envio comuns aos formulários de contato e de currículo. */
export const useFormulario = (inicial, tipo) => {
  const [dados, setDados] = useState(inicial);
  const [erro, setErro] = useState({ email: "", fields: "" });
  const [situacao, setSituacao] = useState("parado");

  const mudar = ({ target }) => {
    const { name, value, type, checked } = target;
    setDados((antes) => ({
      ...antes,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErro((antes) => ({
      fields: "",
      email:
        name === "email" && (!value || validateEmail(value)) ? "" : antes.email,
    }));
    if (situacao === "enviado") setSituacao("parado");
  };

  const conferirEmail = () =>
    setErro((antes) => ({
      ...antes,
      email:
        dados.email && !validateEmail(dados.email)
          ? "Confira o e-mail: falta alguma parte do endereço."
          : "",
    }));

  const enviar = async (e) => {
    e.preventDefault();
    if (situacao === "enviando") return;
    setSituacao("enviando");
    const ok = await handleClick(dados, setDados, setErro, inicial, tipo);
    setSituacao(ok ? "enviado" : "parado");
  };

  const campo = (name) => ({ name, value: dados[name], onChange: mudar });

  return {
    dados,
    setDados,
    erro,
    situacao,
    mudar,
    conferirEmail,
    enviar,
    campo,
  };
};
