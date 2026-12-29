"use client";

import { useEffect } from "react";

/**
 * Abre a folha certa quando o endereço termina em #fiscalizacao, #financeiro
 * ou #regime, traz a folha para a tela quando ela abre fora da vista e volta aos
 * três com a tecla Esc. Sem JavaScript a cena continua abrindo pelo toque.
 */
const AbrirPeloEndereco = () => {
  useEffect(() => {
    const cena = document.querySelector(".mg-cena");

    const abrir = () => {
      const opcao = document.getElementById(window.location.hash.slice(1));
      if (opcao?.name !== "diferencial") return;
      opcao.checked = true;
      cena.scrollIntoView();
    };

    const mostrar = () => {
      if (cena.getBoundingClientRect().top < 0) cena.scrollIntoView();
    };

    const voltar = (e) => {
      const todos = document.getElementById("os-tres");
      if (e.key !== "Escape" || todos.checked) return;
      todos.checked = true;
      todos.focus();
    };

    abrir();
    window.addEventListener("hashchange", abrir);
    cena.addEventListener("change", mostrar);
    cena.addEventListener("keydown", voltar);
    return () => {
      window.removeEventListener("hashchange", abrir);
      cena.removeEventListener("change", mostrar);
      cena.removeEventListener("keydown", voltar);
    };
  }, []);

  return null;
};

export default AbrirPeloEndereco;
