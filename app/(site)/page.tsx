import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import HeroSection from "@/app/components/home/HeroSection";
import BlogSection from "@/app/components/home/BlogSection";
import PilaresSection from '@/app/components/home/PilaresSection'
import EtapasSecoes from "@/app/components/home/EtapasSecoes";
import PeopleSection from "@/app/components/home/PeopleSection";
import GuiasIncorporacaoSection, {
  type GuiaIncorporacaoItem,
} from "@/app/components/GuiasIncorporacaoSection";

const GUIAS_HOME: readonly GuiaIncorporacaoItem[] = [
  {
    slug: "incorporacao-imobiliaria-o-que-e-como-funciona-e-onde-entra-o-investidor",
    tituloFallback: "Incorporação imobiliária: o que é e onde entra o investidor",
  },
  {
    slug: "como-funciona-uma-incorporacao-imobiliaria-do-terreno-ao-registro",
    tituloFallback:
      "Como funciona uma incorporação imobiliária, do terreno ao registro",
  },
  {
    slug: "investir-em-construtora-ou-incorporadora-o-que-muda-para-o-investidor",
    tituloFallback: "Investir em construtora ou incorporadora: o que muda",
  },
  {
    slug: "investimento-imobiliario-guia-do-investidor-sobre-tipos-riscos-e-retorno",
    tituloFallback: "Investimento imobiliário: tipos, riscos e retorno",
  },
];

// O branco do <main> é o que aparece nos cantos que o rounded-b-4xl da hero
// recorta. Não dá para deixar por conta do <body>, que é navy (layout.tsx), nem
// da própria hero, cujo fundo o border-radius recorta junto. --surface é o mesmo
// branco da section logo abaixo, para o encontro das duas não marcar.
// Título absoluto: o template do layout acrescenta o sufixo da marca, e na home
// ele duplicaria "ARCK1PRO".
export const metadata: Metadata = pageMetadata({
  title: "Investimento Imobiliário em Porto Belo SC | ARCK1PRO",
  description:
    "Conheça a ARCK1PRO, estruturadora de incorporações de alto padrão no litoral catarinense, e veja como participar de um empreendimento por meio do ARI.",
  path: "/",
});

export default function Home() {
  return (
    <main style={{ background: "var(--surface)" }}>
      <HeroSection />
      <PilaresSection />
      <EtapasSecoes />
      <PeopleSection />
      <BlogSection />
      <GuiasIncorporacaoSection itens={GUIAS_HOME} />
    </main>
  );
}
