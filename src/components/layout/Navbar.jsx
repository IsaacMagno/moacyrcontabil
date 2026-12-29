"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import AdminLogoGate from "./AdminLogoGate";
import BotaoWhats from "@/components/site/BotaoWhats";
import { empresa, paginas } from "@/helpers/empresa";

const Itens = ({ aoTocar }) => (
  <ul>
    {paginas.map(({ nome, href }) => (
      <li key={href}>
        <Link href={href} onClick={aoTocar}>
          {nome}
        </Link>
      </li>
    ))}
    <li>
      <a
        href={empresa.areaDoCliente}
        target="_blank"
        rel="noopener noreferrer"
        onClick={aoTocar}
      >
        Área do cliente
      </a>
    </li>
  </ul>
);

const Navbar = () => {
  const menuRef = useRef(null);
  const pathname = usePathname();

  const fechar = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  useEffect(fechar, [pathname]);

  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.key !== "Escape" || !menuRef.current?.open) return;
      fechar();
      menuRef.current.querySelector("summary")?.focus();
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, []);

  return (
    <header className="mg mg-menu">
      <div className="mg-largura mg-menu-linha">
        <AdminLogoGate className="mg-logo" />
        <nav className="mg-menu-aberto" aria-label="Principal">
          <Itens />
        </nav>
        <div className="mg-menu-acao">
          <BotaoWhats>WhatsApp</BotaoWhats>
        </div>
        <details className="mg-menu-celular" ref={menuRef}>
          <summary>
            <Menu className="mg-menu-abre" aria-hidden="true" />
            <X className="mg-menu-fecha" aria-hidden="true" />
            Menu
          </summary>
          <nav aria-label="Menu do celular">
            <Itens aoTocar={fechar} />
          </nav>
        </details>
      </div>
    </header>
  );
};

export default Navbar;
