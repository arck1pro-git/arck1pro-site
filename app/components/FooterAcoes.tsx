"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import ContactModal from "./ContactModal";

// As duas partes interativas do rodapé. O rodapé em si é componente de
// servidor: o mapa do site importa guias e comparativos, que num componente de
// cliente iriam inteiros para o JavaScript de toda página.

export function FooterCta({ className }: { className?: string }) {
  const [aberto, setAberto] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={() => setAberto(true)}>
        Quero me qualificar <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
      </button>
      <ContactModal open={aberto} role={aberto ? "investidor" : null} onClose={() => setAberto(false)} />
    </>
  );
}

export function VoltarAoTopo({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      Voltar ao topo <ArrowUp size={14} strokeWidth={2} aria-hidden />
    </button>
  );
}
