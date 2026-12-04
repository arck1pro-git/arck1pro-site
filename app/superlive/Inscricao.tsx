"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LEADS_WEBHOOK_URL } from "@/lib/webhook";
import { PIXEL_META_ID, rastrear } from "@/lib/rastreio";
import s from "./superlive.module.css";

// Mesmo webhook do SprintHub dos outros formulários do site. O campo `tipo`
// identifica a origem do lead no CRM; as UTMs do anúncio vêm da URL.
const UTMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];

function mascaraTelefone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export default function Inscricao() {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [ok, setOk] = useState(false);
  const [telefone, setTelefone] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    setEnviando(true);

    const url = new URL(LEADS_WEBHOOK_URL);
    url.searchParams.set("tipo", "SUPER LIVE ARI");
    url.searchParams.set("nome", String(dados.get("nome") ?? "").trim());
    url.searchParams.set("email", String(dados.get("email") ?? "").trim());
    url.searchParams.set("whatsapp", telefone.replace(/\D/g, ""));
    url.searchParams.set("estado", "");
    url.searchParams.set("cidade", "");
    url.searchParams.set("investe", "");
    url.searchParams.set("valor", "");
    url.searchParams.set("origem", "superlive");
    const params = new URLSearchParams(window.location.search);
    UTMS.forEach((k) => {
      const v = params.get(k);
      if (v) url.searchParams.set(k, v);
    });

    try {
      await fetch(url.toString(), { method: "POST", mode: "no-cors" });
    } catch {
      // no-cors não deixa ler a resposta; a falha de rede não bloqueia a
      // confirmação, como nos outros formulários do site.
    }

    // CRM SUPERLIVEARI: a rota do próprio site repassa ao webhook com o segredo.
    const cookie = (nome: string) =>
      document.cookie.split("; ").find((c) => c.startsWith(`${nome}=`))?.split("=")[1] ?? "";
    try {
      await fetch("/api/superlive-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          nome: String(dados.get("nome") ?? "").trim(),
          email: String(dados.get("email") ?? "").trim(),
          whatsapp: telefone,
          utm_source: params.get("utm_source") ?? "",
          utm_medium: params.get("utm_medium") ?? "",
          utm_campaign: params.get("utm_campaign") ?? "",
          utm_content: params.get("utm_content") ?? "",
          utm_term: params.get("utm_term") ?? "",
          utm_id: params.get("utm_id") ?? "",
          pixel_id: PIXEL_META_ID,
          fbclid: params.get("fbclid") ?? "",
          fbc: decodeURIComponent(cookie("_fbc")),
          fbp: decodeURIComponent(cookie("_fbp")),
        }),
      });
    } catch {
      // Falha no CRM não bloqueia a confirmação para quem se inscreveu.
    }
    setEnviando(false);
    setOk(true);
    rastrear({ nome: "lead", pagina: window.location.pathname });
    // Depois do envio, segue para a página de obrigado com o convite da comunidade.
    router.push("/superlive/obrigado");
  }

  if (ok) {
    return (
      <div className={s.formOk} role="status">
        <span className={s.formOkIcone} aria-hidden>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className={s.formOkTitulo}>Vaga garantida.</p>
        <p className={s.formOkTexto}>
          O link da SUPER LIVE ARI chega pelo WhatsApp que você informou. Até segunda, às 19h.
        </p>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={enviar}>
      <label className={s.campo}>
        <span>Seu nome</span>
        <input name="nome" required autoComplete="name" placeholder="Como podemos te chamar?" />
      </label>
      <label className={s.campo}>
        <span>E-mail</span>
        <input name="email" type="email" required autoComplete="email" placeholder="voce@email.com" />
      </label>
      <label className={s.campo}>
        <span>WhatsApp</span>
        <input
          name="whatsapp"
          required
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(47) 99999-9999"
          value={telefone}
          onChange={(e) => setTelefone(mascaraTelefone(e.target.value))}
          pattern="\(\d{2}\) \d{4,5}-\d{4}"
          title="DDD + número"
        />
      </label>
      <button type="submit" className={s.ctaGrande} disabled={enviando}>
        {enviando ? "Enviando…" : "Quero participar"}
        <Seta />
      </button>
    </form>
  );
}

function Seta() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}
