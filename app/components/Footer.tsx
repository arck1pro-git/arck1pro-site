"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import ContactModal from "./ContactModal";
import { WHATSAPP_URL } from "@/lib/contato";
import { AVISO_REGULATORIO } from "@/lib/site";
import s from "./footer.module.css";

// Rodapé no desenho do rodapé da salte.app: um cartão de cantos de cima
// arredondados, com a chamada à esquerda e as colunas de links à direita, a
// barra legal embaixo e a marca gigante cortada no pé. Cartão navy sobre o
// cinza-claro da última seção, como foi pedido.

const INSTAGRAM = "https://instagram.com/arck1pro";

type LinkRodape = { label: string; href: string; externo?: boolean };

const COLUNAS: { titulo: string; links: LinkRodape[] }[] = [
  {
    titulo: "O negócio",
    links: [
      { label: "ARI", href: "/ari" },
      { label: "Porto Belo", href: "/portobelo" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    titulo: "Sobre",
    links: [
      { label: "Nossa história", href: "/sobre" },
      { label: "Confiança", href: "/confianca" },
    ],
  },
  {
    titulo: "Contato",
    links: [
      { label: "(47) 9 9200-6498", href: WHATSAPP_URL, externo: true },
      { label: "atendimento@arck1pro.com.br", href: "mailto:atendimento@arck1pro.com.br" },
      { label: "Instagram", href: INSTAGRAM, externo: true },
    ],
  },
];

export default function Footer() {
  const [modalAberto, setModalAberto] = useState(false);

  return (
    <div className={s.fundo}>
      <footer id="contato" className={s.rodape}>
        <div className={s.grade}>
          <div className={s.chamada}>
            <p className={s.chamadaTitulo}>
              Fale com a ARCK1PRO.
              <span> Damos sequência à sua qualificação.</span>
            </p>
            <button type="button" className={s.cta} onClick={() => setModalAberto(true)}>
              Quero me qualificar <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
            </button>
          </div>

          <nav className={s.colunas} aria-label="Rodapé">
            {COLUNAS.map((col) => (
              <div key={col.titulo}>
                <p className={s.colunaTitulo}>{col.titulo}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.externo ? (
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className={s.link}>
                          {l.label} <span aria-hidden>↗</span>
                        </a>
                      ) : l.href.startsWith("mailto:") ? (
                        <a href={l.href} className={s.link}>
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className={s.link}>
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className={s.colunaTitulo}>Endereço</p>
              <address className={s.endereco}>
                Av. João Manoel Jacques, 160
                <br />
                Sala 1Z · Balneário Perequê
                <br />
                Porto Belo, SC
              </address>
            </div>
          </nav>
        </div>

        <div className={s.legal}>
          <div>
            <p>© {new Date().getFullYear()} ARCK1PRO · Primeira estruturadora de incorporações do litoral catarinense.</p>
            <p className={s.aviso}>{AVISO_REGULATORIO}</p>
          </div>
          <button
            type="button"
            className={s.topo}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Voltar ao topo <ArrowUp size={14} strokeWidth={2} aria-hidden />
          </button>
        </div>

        <p aria-hidden className={s.marca}>
          ARCK<span>1</span>PRO
        </p>

        <ContactModal open={modalAberto} role={modalAberto ? "investidor" : null} onClose={() => setModalAberto(false)} />
      </footer>
    </div>
  );
}
