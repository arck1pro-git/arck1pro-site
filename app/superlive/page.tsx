import type { Metadata } from "next";
import Image from "next/image";
import Contador from "./Contador";
import Depoimentos, { type Depoimento } from "./Depoimentos";
import Inscricao from "./Inscricao";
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

const PAUTA = [
  {
    n: "01",
    titulo: "Quem ganha com o seu dinheiro",
    texto:
      "O banco usa o seu dinheiro para fazer negócios e fica com uma parte do lucro. Para você, sobra o que ele combinou de pagar.",
  },
  {
    n: "02",
    titulo: "O outro lado do balcão",
    texto:
      "Quem compra o apartamento está do lado de quem paga. Do outro lado está quem incorpora o prédio, e fica com o resultado.",
  },
  {
    n: "03",
    titulo: "Uma ideia nascida em alto mar",
    texto:
      "Séculos atrás, alguém colocava dinheiro num navio e dividia o lucro na volta. Hoje isso é lei no Brasil, e a viagem é a incorporação de um prédio.",
  },
  {
    n: "04",
    titulo: "Suas dúvidas, ao vivo",
    texto:
      "Você pergunta e o Fabrício responde na hora: prazo, contrato e como funciona a entrada no ARI.",
  },
];

const LADOS = [
  {
    quem: "Quem paga aluguel",
    texto: "Todo mês o dinheiro sai, e não volta.",
  },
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

const PASSOS = [
  {
    titulo: "Você escolhe",
    texto: "Quanto quer colocar e por quanto tempo, antes de entrar.",
  },
  {
    titulo: "Entra como sócio",
    texto: "De uma incorporação no litoral de Santa Catarina, sem comprar nenhum imóvel.",
  },
  {
    titulo: "Tudo em contrato",
    texto: "Prazo e lucro projetado definidos desde o início, registrados em contrato.",
  },
];

const FAQ = [
  {
    p: "Quanto custa para participar?",
    r: "Nada. A SUPER LIVE ARI é gratuita: basta se inscrever para receber o link.",
  },
  {
    p: "Onde e quando acontece?",
    r: "Na próxima segunda-feira, às 19h (horário de Brasília), 100% online. O link chega pelo WhatsApp que você informar.",
  },
  {
    p: "Preciso investir alguma coisa?",
    r: "Não. A live é para você entender como o ARI funciona e tirar as suas dúvidas ao vivo, sem compromisso.",
  },
];

function Cta({ children = "Quero participar", grande = false }: { children?: string; grande?: boolean }) {
  return (
    <a href="#participar" className={grande ? s.ctaGrande : s.cta}>
      {children}
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}

export default function SuperLivePage() {
  return (
    <div className={s.pagina}>
      {/* Barra do contador: fixa no topo, sempre apontando para a próxima segunda. */}
      <div className={s.barra}>
        <div className={s.barraInner}>
          <p className={s.barraTexto}>
            <span className={s.pulso} aria-hidden />
            <strong>SUPER LIVE ARI</strong>
            <span className={s.barraData}>Próxima segunda · 19h</span>
          </p>
          <Contador />
          <a href="#participar" className={s.barraCta}>
            Quero participar
          </a>
        </div>
      </div>

      <main>
        {/* HERO */}
        <section className={s.hero}>
          <div className={s.heroBrilho} aria-hidden />
          <div className={s.container}>
            <div className={s.heroGrid}>
              <div className={s.heroTexto}>
                <Image src={logo} alt="ARCK1PRO" className={s.logo} loading="eager" sizes="140px" />
                <p className={s.eyebrow}>
                  <span>Ao vivo</span>
                  <span>Online</span>
                  <span>Gratuita</span>
                </p>
                <h1 className={s.h1}>
                  O dinheiro grande do imobiliário não está no aluguel. Está na{" "}
                  <em>incorporação.</em>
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

        {/* PAUTA */}
        <section className={s.secao} aria-labelledby="pauta">
          <div className={s.container}>
            <p className={s.kicker}>Na live</p>
            <h2 id="pauta" className={s.h2}>
              O que você vai ver <em>ao vivo</em>
            </h2>
            <ol className={s.pauta}>
              {PAUTA.map((item) => (
                <li key={item.n} className={s.pautaItem}>
                  <span className={s.pautaNum}>{item.n}</span>
                  <h3>{item.titulo}</h3>
                  <p>{item.texto}</p>
                </li>
              ))}
            </ol>
            <div className={s.ctaLinha}>
              <Cta />
            </div>
          </div>
        </section>

        {/* LADOS + COMO FUNCIONA */}
        <section className={`${s.secao} ${s.secaoAzul}`} aria-labelledby="lados">
          <div className={s.container}>
            <p className={s.kicker}>Antes de investir</p>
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

            <div className={s.ari}>
              <div className={s.ariMarca}>
                <span className={s.ariSigla}>ARI</span>
                <span className={s.ariNome}>Ativo de Renda Imobiliária</span>
              </div>
              <ol className={s.passos}>
                {PASSOS.map((p, i) => (
                  <li key={p.titulo} className={s.passo}>
                    <span className={s.passoNum}>{i + 1}</span>
                    <div>
                      <h3>{p.titulo}</h3>
                      <p>{p.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className={s.ctaLinha}>
              <Cta />
            </div>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className={s.secao} aria-labelledby="depoimentos">
          <div className={s.container}>
            <div className={s.depoTopo}>
              <div>
                <p className={s.kicker}>Quem já está do lado de lá</p>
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

        {/* APRESENTADOR */}
        <section className={`${s.secao} ${s.secaoAzul}`} aria-labelledby="quem">
          <div className={s.container}>
            <div className={s.host}>
              <div>
                <p className={s.kicker}>Quem apresenta</p>
                <h2 id="quem" className={s.h2}>
                  Fabrício <em>Pavesi</em>
                </h2>
                <p className={s.hostTexto}>
                  Fundador da ARCK1PRO, hub de estruturação de incorporações de alto padrão em Porto
                  Belo, no litoral catarinense. Na SUPER LIVE ARI ele abre como o ARI funciona por
                  dentro: de onde vem o resultado, como fica o contrato e o que acontece em cada
                  etapa da incorporação.
                </p>
                <Cta />
              </div>
              <dl className={s.hostDados}>
                <div>
                  <dt>Desde</dt>
                  <dd>2004</dd>
                </div>
                <div>
                  <dt>Sede</dt>
                  <dd>Porto Belo, SC</dd>
                </div>
                <div>
                  <dt>Formato</dt>
                  <dd>100% online</dd>
                </div>
                <div>
                  <dt>Investimento</dt>
                  <dd>Gratuita</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* INSCRIÇÃO */}
        <section id="participar" className={s.final} aria-labelledby="inscricao">
          <div className={s.heroBrilho} aria-hidden />
          <div className={s.container}>
            <div className={s.finalGrid}>
              <div>
                <p className={s.kicker}>Próxima segunda, 19h</p>
                <h2 id="inscricao" className={s.h2}>
                  Garanta a sua vaga na <em>SUPER LIVE ARI</em>
                </h2>
                <p className={s.finalTexto}>A live começa em</p>
                <Contador variante="grande" />
                <div className={s.faq}>
                  {FAQ.map((f) => (
                    <details key={f.p} className={s.faqItem}>
                      <summary>{f.p}</summary>
                      <p>{f.r}</p>
                    </details>
                  ))}
                </div>
              </div>
              <div className={s.formCaixa}>
                <p className={s.formTitulo}>Quero participar</p>
                <p className={s.formSub}>Inscrição gratuita. Leva 20 segundos.</p>
                <Inscricao />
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
