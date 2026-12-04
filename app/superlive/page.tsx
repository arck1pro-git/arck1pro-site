import type { Metadata } from "next";
import Image from "next/image";
import Contador from "./Contador";
import Depoimentos, { type Depoimento } from "./Depoimentos";
import Participar from "./Participar";
import Rastreio from "./Rastreio";
import s from "./superlive.module.css";
import fotoFabricio from "@/public/fabhricio.png";
import logo from "@/public/logo.png";

// Landing page da SUPER LIVE ARI, a live gratuita de segunda às 19h.
//
// Copy dentro das regras que o Kevin fixou para a campanha (02/12/2026):
// o nome é sempre "SUPER LIVE ARI"; "ARI" vem com "Ativo de Renda
// Imobiliária", nunca "Método ARI"; "incorporação" no lugar de "construção"
// e "obra"; nada de simulação; a data é sempre "próxima segunda-feira", nunca
// dia e mês. E o compliance de sempre: sem valores, porcentagens ou promessa
// de rentabilidade.

export const metadata: Metadata = {
  title: { absolute: "SUPER LIVE ARI · Próxima segunda, 19h · ARCK1PRO" },
  description:
    "Live gratuita e ao vivo: entenda como funciona o ARI, o Ativo de Renda Imobiliária, e como participar do resultado de incorporações no litoral de SC.",
  alternates: { canonical: "/superlive" },
  openGraph: {
    title: "SUPER LIVE ARI · Próxima segunda, 19h",
    description:
      "Como participar do resultado de incorporações no litoral de Santa Catarina, sem comprar nenhum imóvel. Ao vivo, online e gratuita.",
    url: "/superlive",
  },
};

// Aviso que acompanha toda chamada para o ARI.
const AVISO_REGULATORIO =
  "O ARI é um produto de investimento estruturado e o acesso depende de qualificação prévia do investidor. Este conteúdo é informativo e não constitui oferta pública de valores mobiliários.";

const DEPOIMENTOS: Depoimento[] = [
  {
    id: "douglas",
    nome: "Douglas",
    contexto: "Sorocaba, SP · visitou o escritório em Porto Belo",
    frase:
      "Eu investia na bolsa, mas não tinha previsibilidade, transparência e solidez. A melhor coisa que eu fiz na minha vida até agora.",
  },
  {
    id: "jose-filho",
    nome: "José Guilherme Filho",
    contexto: "Investidor e cliente do empreendimento",
    frase:
      "É extremamente transparente. A gente consegue entender o que está acontecendo momento a momento.",
  },
  {
    id: "valdemar",
    nome: "Valdemar Pasquali",
    contexto: "Depoimento em áudio",
    frase:
      "Meu jurídico analisou tudo e concluímos a negociação pela seriedade que eu vi em toda a equipe.",
  },
  {
    id: "jose-silva",
    nome: "José Guilherme Silva",
    contexto: "Veio a Porto Belo conhecer o empreendimento",
    frase:
      "Com o tempo a gente vai conhecendo vocês e vai vendo que o negócio é real mesmo.",
  },
  {
    id: "jose-filho-live",
    nome: "Guilherme Filho",
    contexto: "Depoimento numa das lives",
    frase:
      "Eu me sinto parte do negócio. E se eu sou parte, quero que ele evolua e realmente aconteça.",
  },
];

const LADOS = [
  {
    quem: "Quem compra o apartamento",
    texto: "Fica com um pedaço do prédio. E com o inquilino que atrasa, o imóvel vazio, a reforma.",
  },
  {
    quem: "Quem está na incorporação",
    texto: "Participa do resultado do prédio inteiro. É esse lado que o ARI abre para você.",
    destaque: true,
  },
];

function Cta({ children = "Quero participar", grande = false }: { children?: string; grande?: boolean }) {
  return (
    <Participar className={grande ? s.ctaGrande : s.cta}>
      {children}
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M7 7h10v10" />
        <path d="M7 17 17 7" />
      </svg>
    </Participar>
  );
}

export default function SuperLivePage() {
  return (
    <div className={s.pagina}>
      <Rastreio />
      {/* Barra do contador: fixa no topo, sempre apontando para a próxima segunda. */}
      <div className={s.barra}>
        <div className={`${s.barraInner} ${s.pill}`}>
          <Contador />
        </div>
      </div>

      <main>
        {/* HERO */}
        <section className={s.hero}>
          <div className={s.heroBrilho} aria-hidden />
          <div className={s.container}>
            <div className={s.heroGrid}>
              <div className={s.heroTexto}>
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
                <p className={s.eyebrow}>
                  <span>Ao vivo</span>
                  <span>Online</span>
                  <span>Gratuita</span>
                </p>
                <h1 className={s.h1}>
                  <span className={s.h1Marca}>
                    <span className={`${s.pulso} ${s.h1Pulso}`} aria-hidden />
                    SUPER LIVE ARI:
                  </span>{" "}
                  <span className={s.h1Resto}>
                    O dinheiro grande do imobiliário não está no aluguel. Está na{" "}
                    <em>incorporação.</em>
                  </span>
                </h1>
                <p className={s.lead}>
                  Na <strong>SUPER LIVE ARI</strong>, o Fabrício Pavesi mostra como funciona o ARI, o
                  Ativo de Renda Imobiliária: você entra como sócio de incorporações no litoral de
                  Santa Catarina e participa do resultado, sem comprar nenhum imóvel.
                </p>
                <div className={s.heroAcoes}>
                  <Cta grande />
                  <p className={s.heroQuando}>
                    <strong>Próxima segunda-feira, 19h</strong>
                    <span>Horário de Brasília · 100% online</span>
                  </p>
                </div>
              </div>

              <div className={s.heroFoto}>
                <Image
                  src={fotoFabricio}
                  alt="Fabrício Pavesi apresentando no palco"
                  fetchPriority="high"
                  placeholder="blur"
                  sizes="(max-width: 900px) 92vw, 460px"
                  className={s.heroImg}
                />
                <div className={s.heroSelo}>
                  <span className={s.seloAoVivo}>
                    <span className={s.pulso} aria-hidden /> AO VIVO
                  </span>
                  <span className={s.seloNome}>SUPER LIVE ARI</span>
                  <span className={s.seloSub}>Segunda, às 19h</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className={s.secao} aria-labelledby="depoimentos">
          <div className={s.container}>
            <div className={s.depoTopo}>
              <div>
                <h2 id="depoimentos" className={s.h2}>
                  Investidores que vieram ver <em>de perto</em>
                </h2>
              </div>
              <p className={s.depoIntro}>
                Eles conheceram o ARI, vieram a Porto Belo e contam como foi. Dê o play.
              </p>
            </div>
            <Depoimentos itens={DEPOIMENTOS} />
            <div className={s.ctaLinha}>
              <Cta />
            </div>
          </div>
        </section>

        {/* PAUTA */}
        <section className={s.secao}>
          <div className={s.container}>
            <p className={s.sintese}>
              No evento, você vai ver como seu dinheiro pode ser aplicado em{" "}
              <span className={s.sinteseDestaque}>incorporações de alto padrão</span>, sem comprar
              nenhum imóvel. Do banco à incorporação, com suas dúvidas respondidas ao vivo.
            </p>
            <div className={s.ctaLinha}>
              <Cta />
            </div>
          </div>
        </section>

        {/* LADOS + COMO FUNCIONA */}
        <section className={`${s.secao} ${s.secaoAzul}`} aria-labelledby="lados">
          <div className={s.container}>
            <h2 id="lados" className={s.h2}>
              De qual lado você <em>quer estar?</em>
            </h2>
            <div className={s.lados}>
              {LADOS.map((l) => (
                <div key={l.quem} className={l.destaque ? s.ladoDestaque : s.lado}>
                  <p className={s.ladoQuem}>{l.quem}</p>
                  <p className={s.ladoTexto}>{l.texto}</p>
                </div>
              ))}
            </div>

            <div className={s.ctaLinha}>
              <Cta />
            </div>
          </div>
        </section>

        {/* APRESENTADOR */}
        <section className={`${s.secao} ${s.secaoAzul}`} aria-labelledby="quem">
          <div className={s.container}>
            <div className={s.host}>
              <div>
                <h2 id="quem" className={s.hostNome}>
                  Fabhrício <em>Pavesi</em>
                </h2>
                <div className={s.hostFoto}>
                  <Image
                    src={fotoFabricio}
                    alt="Fabrício Pavesi"
                    fill
                    sizes="(max-width: 900px) 92vw, 420px"
                    className={s.hostImg}
                  />
                </div>
                <p className={s.hostTexto}>
                  Fundador da ARCK1PRO, com mais de 20 anos de atuação no mercado imobiliário e mais de
                  350 empreendimentos estruturados no litoral catarinense. Na SUPER LIVE ARI ele abre
                  como o ARI funciona por dentro: de onde vem o resultado, como fica o contrato e o que
                  acontece em cada etapa da incorporação.
                </p>
                <Cta />
              </div>
            </div>
          </div>
        </section>

        {/* INSCRIÇÃO */}
        <section id="participar" className={s.final} aria-labelledby="inscricao">
          <div className={s.heroBrilho} aria-hidden />
          <div className={s.container}>
            <div className={s.finalGrid}>
              <div>
                <h2 id="inscricao" className={s.h2}>
                  Garanta a sua vaga na <em>SUPER LIVE ARI</em>
                </h2>
                <p className={s.finalTexto}>A live começa em</p>
                <div className={`${s.finalContador} ${s.pill}`}>
                  <Contador />
                </div>
              </div>
              <div className={s.formCaixa}>
                <p className={s.formTitulo}>
                  Em <span className={s.numDez}>10 segundos</span> você garante acesso ao <span className={s.negrito}>evento</span>.
                </p>
                <Cta grande />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.rodape}>
        <div className={s.container}>
          <Image src={logo} alt="ARCK1PRO" className={s.logoRodape} sizes="120px" />
          <p className={s.aviso}>{AVISO_REGULATORIO}</p>
          <p className={s.aviso}>
            Lucro projetado não é garantia de retorno. © {new Date().getFullYear()} ARCK1PRO · Porto Belo, SC
          </p>
        </div>
      </footer>
    </div>
  );
}
