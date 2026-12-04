"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import s from "./superlive.module.css";

export type Depoimento = {
  id: string;
  nome: string;
  contexto: string;
  frase: string;
};

// Os vídeos saem do Drive (Marketing › 7. Conteudos › 4. Depoimentos),
// reduzidos para 540x960 em public/superlive. Nenhum é baixado antes do
// clique: na carga da página só entram as capas, e só as visíveis.
export default function Depoimentos({ itens }: { itens: Depoimento[] }) {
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
    <div className={s.depoWrap}>
      <ul ref={trilho} className={s.depoTrilho} aria-label="Depoimentos em vídeo">
        {itens.map((d) => (
          <li key={d.id} className={s.depoCard}>
            <div className={s.depoMidia}>
              {tocando === d.id ? (
                <video
                  className={s.depoVideo}
                  src={`/superlive/${d.id}.mp4`}
                  poster={`/superlive/${d.id}.jpg`}
                  controls
                  autoPlay
                  playsInline
                  onPlay={(e) => {
                    // Um vídeo de cada vez.
                    document
                      .querySelectorAll<HTMLVideoElement>(`.${s.depoVideo}`)
                      .forEach((v) => v !== e.currentTarget && v.pause());
                  }}
                />
              ) : (
                <button
                  type="button"
                  className={s.depoPlay}
                  onClick={() => setTocando(d.id)}
                  aria-label={`Assistir ao depoimento de ${d.nome}`}
                >
                  <Image
                    src={`/superlive/${d.id}.jpg`}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 78vw, 300px"
                    className={s.depoCapa}
                  />
                  <span className={s.depoPlayIcone} aria-hidden>
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.6-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
            <blockquote className={s.depoTexto}>
              <p>“{d.frase}”</p>
              <footer>
                <strong>{d.nome}</strong>
                <span>{d.contexto}</span>
              </footer>
            </blockquote>
          </li>
        ))}
      </ul>

      <div className={s.depoSetas}>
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
  );
}
