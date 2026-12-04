// Eventos de rastreio da landing da SUPER LIVE ARI.
//
// Empurra cada evento para window.dataLayer (GTM) e, se estiverem instalados,
// também para gtag (GA4) e fbq (Meta Pixel). Não instala nenhuma tag: quem
// carrega o GTM/pixel/GA4 é o script do site. Respeita a escolha de análise
// do banner de cookies (chave "arck1pro-cookie-consent", campo analytics).

const STORAGE_KEY = "arck1pro-cookie-consent";

type Evento = {
  nome: string; // "page_view" | "lead"
  pagina?: string;
  origem?: string;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

// Pixel da Meta da marca (Pixel Arck1pro 2026).
export const PIXEL_META_ID = "2102101857297540";

function consentimento(chave: "analytics" | "marketing") {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return true; // sem escolha salva: o banner começa com as opções marcadas
    const c = JSON.parse(raw) as Record<string, boolean | undefined>;
    return c[chave] !== false;
  } catch {
    return true;
  }
}

function analyticsPermitido() {
  return consentimento("analytics");
}

// Carrega o Meta Pixel (fbevents.js) e dispara o PageView. Só roda se o
// visitante não recusou marketing no banner de cookies.
export function carregarPixelMeta(id: string = PIXEL_META_ID) {
  if (typeof window === "undefined" || window.fbq || !consentimento("marketing")) return;

  const fila: unknown[][] = [];
  const fbq = Object.assign((...args: unknown[]) => void fila.push(args), {
    queue: fila,
    loaded: true,
    version: "2.0",
  });
  window.fbq = fbq as unknown as Window["fbq"];

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  window.fbq?.("init", id);
  window.fbq?.("track", "PageView");
}

export function rastrear({ nome, pagina, origem = "superlive" }: Evento) {
  if (typeof window === "undefined" || !analyticsPermitido()) return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: nome, pagina, origem });

  if (nome === "lead") {
    window.fbq?.("track", "Lead", { content_name: "SUPER LIVE ARI" });
    window.gtag?.("event", "generate_lead", { origem });
  } else if (nome === "page_view") {
    window.gtag?.("event", "page_view", { page_path: pagina });
  }
}
