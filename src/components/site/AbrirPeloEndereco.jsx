"use client";

import { useEffect } from "react";

/** Abre a pergunta quando o endereço termina em #fiscalizacao, #financeiro ou #regime. */
const AbrirPeloEndereco = () => {
  useEffect(() => {
    const abrir = () => {
      const alvo = document.getElementById(window.location.hash.slice(1));
      if (alvo instanceof HTMLDetailsElement) {
        alvo.open = true;
        alvo.scrollIntoView();
      }
    };
    abrir();
    window.addEventListener("hashchange", abrir);
    return () => window.removeEventListener("hashchange", abrir);
  }, []);

  return null;
};

export default AbrirPeloEndereco;
