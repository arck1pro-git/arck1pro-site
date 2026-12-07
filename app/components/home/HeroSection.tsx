"use client";

import { useEffect, useRef, useState } from "react";
import {
  Building2,
  CalendarClock,
  Gem,
  Landmark,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import ContactModal from "../ContactModal";
import HeroVideo from "../HeroVideo";
import s from "./hero.module.css";

// Temas que correm na faixa do pé da hero. A lista vai duas vezes no trilho
// para o loop de -50% emendar sem salto.
const TEMAS = [
  { Icone: Building2, texto: "Incorporação" },
  { Icone: ShieldCheck, texto: "Lastro físico" },
  { Icone: Landmark, texto: "ATIVO DE RENDA IMOBILIÁRIA" },
  { Icone: Users, texto: "Grupo restrito" },
  { Icone: Gem, texto: "Investidores qualificados" },
  { Icone: MapPin, texto: "Porto Belo, SC" },
  { Icone: CalendarClock, texto: "Desde 2004" },
];

// Hero no desenho da hero da salte.app (ver hero.module.css): título
// centralizado com pílulas de foto na frase, um CTA em pílula branca e a
// faixa de temas no pé. O vídeo de fundo continua o do site.
export default function HeroSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  // Encolher ao rolar: no CSS via animation-timeline (Chrome, Edge). Onde o
  // navegador não tem, o mesmo efeito em JS, preso ao scroll por rAF.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (CSS.supports("animation-timeline: scroll()")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const celular = matchMedia("(max-width: 640px)");
    let pedido = 0;
    const aplica = () => {
      pedido = 0;
      const p = Math.min(1, Math.max(0, scrollY / 420));
      const fim = celular.matches ? 0.94 : 0.965;
      hero.style.transform = `translateY(${(celular.matches ? 12 : 24) * p}px) scale(${1 - (1 - fim) * p})`;
      hero.style.borderRadius = `${32 * p}px`;
    };
    const aoRolar = () => {
      if (!pedido) pedido = requestAnimationFrame(aplica);
    };
    addEventListener("scroll", aoRolar, { passive: true });
    aplica();
    return () => {
      removeEventListener("scroll", aoRolar);
      cancelAnimationFrame(pedido);
    };
  }, []);

  return (
    <div className={s.palco} style={{ marginTop: "calc(var(--header-h) * -1)" }}>
    <section id="hero" ref={heroRef} className={s.hero}>
      <HeroVideo />
      <div aria-hidden className={s.veu} />
      <div aria-hidden className={s.reticula} />

      <div className={s.conteudo}>
        <h1 className={s.titulo}>
          Segurança,{" "}
          valorização{" "}
          e{" "}
          <span aria-hidden className={`${s.forma} ${s.chave}`}>
            <span className={s.chaveBotao}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 16l5-5 4 4 7-8" />
                <path d="M14 7h6v6" />
              </svg>
            </span>
          </span>{" "}
          rentabilidade.
        </h1>

        <p className={s.apoio}>
          A incorporação, a fase mais rentável do imobiliário, aberta para um grupo restrito de investidores qualificados.
        </p>

        <button type="button" className={s.cta} onClick={() => setModalOpen(true)}>
          Quero me qualificar
        </button>
      </div>

      <div className={s.faixa} aria-label="O que é a ARCK1PRO">
        <div className={s.trilho}>
          {[0, 1].map((copia) => (
            <ul key={copia} className={s.grupo} aria-hidden={copia === 1 || undefined}>
              {TEMAS.map(({ Icone, texto }) => (
                <li key={texto} className={s.item}>
                  <span className={s.icone}>
                    <Icone size={16} strokeWidth={1.8} aria-hidden />
                  </span>
                  {texto}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <ContactModal open={modalOpen} role={modalOpen ? "investidor" : null} onClose={() => setModalOpen(false)} />
    </section>
    </div>
  );
}
