import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./ds.css";

// Base absoluta das URLs de metadata (canonical, OpenGraph, JSON-LD).
import {
  OG_IMAGE,
  OG_IMAGE_ALT,
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/site";
import { WHATSAPP_NUMERO } from "@/lib/contato";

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
    default: "ARCK1PRO — Hub de Estruturação Imobiliária · Porto Belo SC",
    template: "%s · ARCK1PRO",
  },
  // Até 160 caracteres: acima disso o Google corta a frase no meio na SERP.
  description:
    "Hub de estruturação de incorporações de alto padrão em Porto Belo, SC. O ARI é o ativo com garantia real de 200% em unidades registradas em cartório.",
  applicationName: "ARCK1PRO",
  alternates: { canonical: "/" },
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
    url: SITE_URL,
    siteName: "ARCK1PRO",
    title: "ARCK1PRO — Hub de Estruturação Imobiliária · Porto Belo SC",
    description:
      "Estruturação de incorporações de alto padrão no litoral catarinense. ARI com garantia real de 200% em unidades registradas em cartório.",
    // og.jpg, e não hero.png: aquela tem 2,7 MB e 2560px de lado, acima do
    // que WhatsApp e X aceitam para gerar preview.
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ARCK1PRO — Hub de Estruturação Imobiliária · Porto Belo SC",
    description:
      "Estruturação de incorporações de alto padrão no litoral catarinense. ARI com garantia real de 200% em unidades registradas.",
    images: [OG_IMAGE],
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

// O telefone sai de WHATSAPP_NUMERO, o mesmo que abastece os botões de
// WhatsApp do header, do rodapé e das CTAs. O schema declarava 47 99145-8708
// enquanto os botões e o llms.txt usavam 47 99200-6498: dois telefones para a
// mesma empresa enfraquecem a ficha de negócio local.
const TELEFONE_E164 = `+${WHATSAPP_NUMERO}`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "RealEstateAgent"],
      "@id": ORGANIZATION_ID,
      name: "ARCK1PRO",
      alternateName: "Arck1Pro",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description:
        "Hub de estruturação de incorporações de alto padrão no litoral catarinense.",
      foundingDate: "2004",
      founder: { "@type": "Person", name: "Fabrício Pavesi Junior" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. João Manoel Jacques, 160, Sala 1Z",
        addressLocality: "Porto Belo",
        addressRegion: "SC",
        addressCountry: "BR",
      },
      telephone: TELEFONE_E164,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: TELEFONE_E164,
        contactType: "customer service",
        email: "atendimento@arck1pro.com.br",
        availableLanguage: "Portuguese",
      },
      sameAs: ["https://www.instagram.com/arck1pro/"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "ARCK1PRO",
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "pt-BR",
    },
  ],
};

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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
