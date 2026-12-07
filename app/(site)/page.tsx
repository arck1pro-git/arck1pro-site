import type { Metadata } from "next";
import HeroSection from "@/app/components/home/HeroSection";
import BlogSection from "@/app/components/home/BlogSection";
import PilaresSection from '@/app/components/home/PilaresSection'
import EtapasSecoes from "@/app/components/home/EtapasSecoes";
import PeopleSection from "@/app/components/home/PeopleSection";

// O branco do <main> é o que aparece nos cantos que o rounded-b-4xl da hero
// recorta. Não dá para deixar por conta do <body>, que é navy (layout.tsx), nem
// da própria hero, cujo fundo o border-radius recorta junto. --surface é o mesmo
// branco da section logo abaixo, para o encontro das duas não marcar.
// Título absoluto: o template do layout acrescenta o sufixo da marca, e na home
// ele duplicaria "ARCK1PRO".
export const metadata: Metadata = {
  title: { absolute: "ARCK1PRO — Hub de Estruturação Imobiliária · Porto Belo SC" },
  description:
    "Hub de estruturação de incorporações de alto padrão em Porto Belo, SC. O ARI é o ativo com garantia real de 200% em unidades registradas em cartório.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main style={{ background: "var(--surface)" }}>
      <HeroSection />
      <PilaresSection />
      <EtapasSecoes />
      <PeopleSection />
      <BlogSection />
    </main>
  );
}
