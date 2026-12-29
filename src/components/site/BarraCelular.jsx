"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { empresa } from "@/helpers/empresa";
import BotaoWhats from "./BotaoWhats";

/**
 * Barra fixa do celular. Aparece quando o botão do topo sai da tela e some no
 * rodapé, para não cobrir nada.
 */
const BarraCelular = () => {
  const pathname = usePathname();
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const botao = document.querySelector("[data-acao-topo]");
    const rodape = document.querySelector("[data-rodape]");
    let botaoNaTela = Boolean(botao);
    let rodapeNaTela = false;

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(({ target, isIntersecting }) => {
        if (target === botao) botaoNaTela = isIntersecting;
        if (target === rodape) rodapeNaTela = isIntersecting;
      });
      setVisivel(!botaoNaTela && !rodapeNaTela);
    });

    [botao, rodape].filter(Boolean).forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, [pathname]);

  return (
    <div className="mg mg-barra" data-visivel={visivel}>
      <BotaoWhats tom="amarelo">WhatsApp</BotaoWhats>
      <a className="mg-botao mg-botao-claro" href={empresa.telefone.link}>
        <Phone className="mg-botao-icone" aria-hidden="true" />
        Ligar
      </a>
    </div>
  );
};

export default BarraCelular;
