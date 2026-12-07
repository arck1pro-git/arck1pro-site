"use client";

// Depoimentos em vídeo dos investidores, na home. Dobra clara entre as etapas
// e a do líder, que são escuras. Cada card mostra só a capa; o vídeo só é
// baixado no clique, e um de cada vez toca. No celular os cards ficam lado a
// lado numa faixa com rolagem e setas; no desktop, os cinco numa linha.

import Image from "next/image";
import { useRef, useState } from "react";
import { DEPOIMENTOS } from "@/lib/depoimentos";
import s from "./depoimentos.module.css";

export default function DepoimentosSection() {
  const trilho = useRef<HTMLUListElement>(null);
  const [tocando, setTocando] = useState<string | null>(null);

  function rolar(direcao: 1 | -1) {
    const el = trilho.current;
    if (!el) return;
    const card = el.querySelector("li");
    const passo = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollBy({ left: passo * direcao, behavior: "smooth" });
  }

  return (
    <section id="depoimentos" className="ds-secao ds-secao--cinza" aria-labelledby="depoimentos-titulo">
      <div className="ds-container reveal">
        <div className={s.topo}>
          <div>
            <p className="ds-eyebrow">Depoimentos</p>
            <h2 id="depoimentos-titulo" className="ds-h2">
              Quem já investe com a ARCK1PRO
            </h2>
          </div>
          <div className={s.setas}>
            <button type="button" className={s.seta} onClick={() => rolar(-1)} aria-label="Depoimento anterior">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button type="button" className={s.seta} onClick={() => rolar(1)} aria-label="Próximo depoimento">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <ul ref={trilho} className={s.trilho} aria-label="Depoimentos em vídeo">
          {DEPOIMENTOS.map((d) => (
            <li key={d.id} className={s.card}>
              <div className={s.midia}>
                {tocando === d.id ? (
                  <video
                    className={s.video}
                    src={`/superlive/${d.id}.mp4`}
                    poster={`/superlive/${d.id}.jpg`}
                    controls
                    autoPlay
                    playsInline
                    onPlay={(e) => {
                      document
                        .querySelectorAll<HTMLVideoElement>(`.${s.video}`)
                        .forEach((v) => v !== e.currentTarget && v.pause());
                    }}
                  />
                ) : (
                  <button
                    type="button"
                    className={s.play}
                    onClick={() => setTocando(d.id)}
                    aria-label={`Assistir ao depoimento de ${d.nome}`}
                  >
                    <Image
                      src={`/superlive/${d.id}.jpg`}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 40vw, 240px"
                      className={s.capa}
                    />
                    <span className={s.playIcone} aria-hidden>
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                      </svg>
                    </span>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
