import type { Metadata } from "next";
import Image from "next/image";
import Contador from "../Contador";
import s from "../superlive.module.css";
import logo from "@/public/logo.png";

// Página de obrigado da SUPER LIVE ARI: o formulário manda para cá depois do
// envio. O passo seguinte é entrar na comunidade do WhatsApp, onde chega o
// link da live.

const COMUNIDADE_WHATSAPP = "https://chat.whatsapp.com/HYOqpjm5d0GHSuKiSnB5Sf";

export const metadata: Metadata = {
  title: { absolute: "Vaga garantida · SUPER LIVE ARI · ARCK1PRO" },
  robots: { index: false, follow: false },
};

export default function ObrigadoPage() {
  return (
    <div className={s.pagina}>
      <main className={s.obrigado}>
        <div className={s.heroBrilho} aria-hidden />
        <div className={s.container}>
          <div className={s.lockup}>
            <Image
              src="/superlive/amaan-branco.png"
              alt="Amaan Incorporadora"
              width={1410}
              height={352}
              className={s.lockupAmaan}
              loading="eager"
              sizes="170px"
            />
            <span className={s.lockupE} aria-hidden>
              &amp;
            </span>
            <Image src={logo} alt="ARCK1PRO" className={s.lockupArck} loading="eager" sizes="120px" />
          </div>

          <h1 className={s.obrigadoTitulo}>
            Vaga <em>garantida.</em>
          </h1>
          <p className={s.obrigadoTexto}>
            Agora entre na comunidade do WhatsApp da SUPER LIVE ARI. É por lá que chegam o link
            da live e os avisos.
          </p>

          <a
            href={COMUNIDADE_WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className={s.ctaGrande}
          >
            Entrar na comunidade
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </a>

          <p className={s.obrigadoQuando}>A live começa em</p>
          <div className={`${s.finalContador} ${s.pill}`}>
            <Contador />
          </div>
        </div>
      </main>
    </div>
  );
}
