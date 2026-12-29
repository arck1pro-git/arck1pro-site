import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./ds.css";

// Base absoluta das URLs de metadata (canonical, OpenGraph, JSON-LD).
import { OG_IMAGE, SITE_URL, jsonLdString } from "@/lib/site";
import { entidadesJsonLd } from "@/lib/empresa";

// Inter é variável: não precisa listar weight, vem com o eixo inteiro (o site
// usa de 300 a 700).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// A Manrope saiu: era carregada em todas as páginas para a headline de uma
// versão antiga da seção do método, e nenhum componente a usava mais.

// A serifa do site. Variável, então sem lista de weight. Os dois cortes: o
// itálico dos destaques dourados e dos títulos das etapas, e o normal dos
// títulos da hero e do método, no estilo dos títulos da AMAAN.
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
  display: "swap",
});

// Títulos da home no desenho da salte.app: Plus Jakarta Sans em semibold.
// Variável, então sem lista de weight. Fica só na variável --font-jakarta, para
// não mudar os títulos das outras páginas.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// A Poppins saiu: os títulos (--font-display, no globals.css) passaram a usar a
// Inter, a mesma do corpo, que já vem variável com todos os pesos. Para voltar,
// é recarregar a Poppins aqui com `variable: "--font-display"` e devolver o
// --font-display do globals.css para "Poppins".

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Barra do navegador no celular no mesmo azul escuro do <body> e do header,
  // em vez do cinza padrão do sistema por cima da hero.
  themeColor: "#001031",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Investimento Imobiliário em Porto Belo SC | ARCK1PRO",
    template: "%s · ARCK1PRO",
  },
  // Até 160 caracteres: acima disso o Google corta a frase no meio na SERP.
  description:
    "Conheça a ARCK1PRO, estruturadora de incorporações de alto padrão no litoral catarinense, e veja como participar de um empreendimento por meio do ARI.",
  applicationName: "ARCK1PRO",
  // Sem alternates.canonical aqui de propósito: o layout é herdado por todas
  // as rotas, e o canonical "/" que morava aqui fazia cada post do blog se
  // declarar cópia da home. Cada página define a própria canônica.
  keywords: [
    "ARCK1PRO",
    "ARI",
    "Ativo de Renda Imobiliária",
    "incorporação imobiliária",
    "Porto Belo",
    "Costa Esmeralda",
    "litoral catarinense",
    "SCP",
    "Tourmaline Tower",
  ],
  authors: [{ name: "ARCK1PRO" }],
  creator: "ARCK1PRO",
  publisher: "ARCK1PRO",
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "ARCK1PRO",
    title: "Investimento Imobiliário em Porto Belo SC | ARCK1PRO",
    description:
      "Conheça a ARCK1PRO, estruturadora de incorporações de alto padrão no litoral catarinense, e veja como participar de um empreendimento por meio do ARI.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Investimento Imobiliário em Porto Belo SC | ARCK1PRO",
    description:
      "Conheça a ARCK1PRO, estruturadora de incorporações de alto padrão no litoral catarinense, e veja como participar de um empreendimento por meio do ARI.",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// Grafo de entidades (empresa, site, fundadores) em lib/empresa: mesma fonte
// do rodapé, de /sobre e do llms.txt.
const organizationJsonLd = entidadesJsonLd();

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      data-theme="light"
      className={`${inter.variable} ${playfair.variable} ${jakarta.variable}`}
    >
      {/* O vídeo da hero vem do Storage do Supabase; abrir DNS + TLS junto com o
          HTML tira o handshake do caminho crítico do autoplay. */}
      <head>
        <link rel="preconnect" href="https://vlxejpotqiodxdlmmqel.supabase.co" />
      </head>
      <body style={{ background: "var(--brand-navy)" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
