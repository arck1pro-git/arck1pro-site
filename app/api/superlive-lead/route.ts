import { NextResponse } from "next/server";

// Envia o lead da SUPER LIVE ARI ao CRM (webhook SUPERLIVEARI).
// A URL, com o segredo, fica na variável de ambiente SUPERLIVEARI_WEBHOOK_URL
// e nunca vai ao navegador: o formulário chama esta rota no mesmo domínio.
export const dynamic = "force-dynamic";

const CAMPOS_EXTRAS = [
  "nome",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "utm_id",
  "pixel_id",
  "fbclid",
  "fbc",
  "fbp",
] as const;

export async function POST(req: Request) {
  const destino = process.env.SUPERLIVEARI_WEBHOOK_URL;
  if (!destino) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  let dados: Record<string, unknown>;
  try {
    dados = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const email = String(dados.email ?? "").trim();
  const digitos = String(dados.whatsapp ?? "").replace(/\D/g, "");
  if (!email || !digitos) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }

  // O CRM pede DDI + DDD + número: 5547999999999.
  const whatsapp = digitos.length <= 11 ? `55${digitos}` : digitos;

  const corpo: Record<string, string> = { email, whatsapp };
  for (const campo of CAMPOS_EXTRAS) {
    const valor = dados[campo];
    if (valor) corpo[campo] = String(valor).trim();
  }

  try {
    const res = await fetch(destino, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corpo),
      cache: "no-store",
    });
    return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
