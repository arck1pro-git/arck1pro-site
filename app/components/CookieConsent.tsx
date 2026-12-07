"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Aviso de cookies com escolha granular (LGPD), separando categorias
 * essenciais, de análise e de marketing. O consentimento fica registrado
 * em localStorage e dispara um CustomEvent("cookie-consent") para que as
 * ferramentas de análise/marketing possam ser carregadas só após o aceite.
 */

const STORAGE_KEY = "arck1pro-cookie-consent";

type Consent = {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
};

function persist(consent: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // localStorage indisponível — segue sem persistir
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("cookie-consent", { detail: consent }));
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  useEffect(() => {
    let hasConsent = false;
    try {
      hasConsent = Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      hasConsent = false;
    }
    // Lê o consentimento só no cliente para evitar mismatch de hidratação.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!hasConsent) setVisible(true);
  }, []);

  function save(next: { analytics: boolean; marketing: boolean }) {
    persist({
      essential: true,
      analytics: next.analytics,
      marketing: next.marketing,
      timestamp: new Date().toISOString(),
    });
    setVisible(false);
  }

  // Altura da barra em --cookie-h, no <html>: o botão do WhatsApp e a pausa
  // do vídeo da hero sobem por essa altura enquanto a barra está aberta, em
  // vez de ficarem escondidos atrás dela. Ao fechar, volta a 0.
  const barraRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const raiz = document.documentElement;
    const barra = barraRef.current;
    if (!visible || !barra) {
      raiz.style.setProperty("--cookie-h", "0px");
      return;
    }
    const medir = () => raiz.style.setProperty("--cookie-h", `${barra.offsetHeight}px`);
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(barra);
    return () => {
      ro.disconnect();
      raiz.style.setProperty("--cookie-h", "0px");
    };
  }, [visible, customizing]);

  if (!visible) return null;

  // Barra fina no pé da tela, de ponta a ponta, como o aviso do site da
  // AMAAN. Era um card de 560px centrado embaixo, que no desktop cobria o
  // segundo botão da hero e no celular ocupava ~40% da tela, com um botão por
  // linha. O título virou a abertura em negrito do próprio texto, e o
  // "Personalizar" virou link, para os dois botões caberem numa linha.
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Aviso de cookies"
      ref={barraRef}
      className="font-sans"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 300,
        background: "rgba(255,255,255,0.97)",
        backdropFilter: "blur(20px) saturate(160%)",
        WebkitBackdropFilter: "blur(20px) saturate(160%)",
        color: "var(--ds-tinta)",
        borderTop: "1px solid var(--ds-linha)",
        boxShadow: "0 -12px 40px -12px rgba(11,15,25,0.18)",
        // Mesma borda do conteúdo do site (header e .container de 1280px).
        padding: "var(--s-4) max(var(--s-6), calc((100% - 1280px) / 2))",
      }}
    >
      {/* Texto e botões lado a lado no desktop. Ao personalizar, empilha: as
          três opções precisam da largura toda entre o texto e os botões. */}
      <div
        className={`flex flex-col gap-3 ${customizing ? "" : "lg:flex-row lg:items-center lg:gap-10"}`}
      >
      <p
        style={{
          fontSize: "var(--fs-13)",
          lineHeight: 1.55,
          color: "var(--ds-cinza)",
          margin: 0,
          flex: 1,
        }}
      >
        <strong style={{ color: "var(--ds-tinta)", fontWeight: 600 }}>Privacidade e cookies.</strong>{" "}
        Utilizamos cookies essenciais para o funcionamento do site e, com a sua
        autorização, cookies de análise e de marketing.
        {/* A última frase só aparece do desktop para cima: no telefone o link
            "Personalizar" já diz que dá para escolher, e duas linhas a menos
            deixam a barra mais baixa sobre a hero. */}
        <span className="hidden lg:inline">
          {" "}Você pode escolher o que permitir e revisar essa escolha a qualquer momento.
        </span>
      </p>

      {customizing && (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-3)" }}>
          <label style={{ display: "flex", gap: "var(--s-3)", alignItems: "flex-start", opacity: 0.7 }}>
            <input type="checkbox" checked disabled aria-label="Cookies essenciais (sempre ativos)" style={{ marginTop: 3 }} />
            <span style={{ fontSize: "var(--fs-13)", lineHeight: 1.5 }}>
              <strong>Essenciais</strong> — sempre ativos. Necessários para a navegação e segurança.
            </span>
          </label>
          <label style={{ display: "flex", gap: "var(--s-3)", alignItems: "flex-start", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              style={{ marginTop: 3 }}
            />
            <span style={{ fontSize: "var(--fs-13)", lineHeight: 1.5 }}>
              <strong>Análise</strong> — medem o uso do site para melhorarmos a experiência.
            </span>
          </label>
          <label style={{ display: "flex", gap: "var(--s-3)", alignItems: "flex-start", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              style={{ marginTop: 3 }}
            />
            <span style={{ fontSize: "var(--fs-13)", lineHeight: 1.5 }}>
              <strong>Marketing</strong> — permitem mensuração de campanhas e remarketing.
            </span>
          </label>
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--s-2) var(--s-3)",
          flexShrink: 0,
        }}
      >
        {customizing ? (
          <button
            type="button"
            className="ds-pill"
            style={{ height: 40, fontSize: 14 }}
            onClick={() => save({ analytics, marketing })}
          >
            Salvar preferências
          </button>
        ) : (
          <>
            <button
              type="button"
              className="ds-pill"
              style={{ height: 40, fontSize: 14 }}
              onClick={() => save({ analytics: true, marketing: true })}
            >
              Aceitar todos
            </button>
            <button
              type="button"
              className="ds-pill ds-pill--claro"
              style={{ height: 40, fontSize: 14 }}
              onClick={() => save({ analytics: false, marketing: false })}
            >
              Rejeitar não essenciais
            </button>
          </>
        )}
        {/* Link de texto, e não um terceiro botão. */}
        <button
          type="button"
          onClick={() => setCustomizing((v) => !v)}
          style={{
            background: "none",
            border: "none",
            padding: "var(--s-2) var(--s-1)",
            color: "var(--ds-cinza)",
            fontSize: "var(--fs-13)",
            textDecoration: "underline",
            textUnderlineOffset: 3,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          {customizing ? "Voltar" : "Personalizar"}
        </button>
      </div>
      </div>
    </div>
  );
}
