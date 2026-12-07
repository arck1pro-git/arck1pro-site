import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/contato";
import { AVISO_REGULATORIO } from "@/lib/site";
import { GUIAS, GUIA_SLUGS } from "@/lib/guias";
import { COMPARATIVOS } from "@/lib/comparativos";
import { EMPRESA } from "@/lib/empresa";
import { FooterCta, VoltarAoTopo } from "./FooterAcoes";
import s from "./footer.module.css";

// Rodapé no desenho do rodapé da salte.app: um cartão de cantos de cima
// arredondados, com a chamada à esquerda e as colunas de links à direita, o
// mapa do site, a barra legal embaixo e a marca gigante cortada no pé.
//
// Componente de servidor: só o botão de qualificação e o "Voltar ao topo" são
// interativos (FooterAcoes). O mapa do site garante que toda página indexável
// tenha link rastreável saindo de todas as outras.

const INSTAGRAM = "https://instagram.com/arck1pro";

type LinkRodape = { label: string; href: string; externo?: boolean };

const COLUNAS: { titulo: string; links: LinkRodape[] }[] = [
  {
    titulo: "O negócio",
    links: [
      { label: "ARI", href: "/ari" },
      { label: "Simulador", href: "/simulador" },
      { label: "Porto Belo", href: "/portobelo" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    titulo: "Sobre",
    links: [
      { label: "Nossa história", href: "/sobre" },
      { label: "Confiança", href: "/confianca" },
    ],
  },
  {
    titulo: "Contato",
    links: [
      { label: "(47) 9 9286-4926", href: WHATSAPP_URL, externo: true },
      { label: "atendimento@arck1pro.com.br", href: "mailto:atendimento@arck1pro.com.br" },
      { label: "Instagram", href: INSTAGRAM, externo: true },
    ],
  },
];

const MAPA: { titulo: string; links: LinkRodape[] }[] = [
  {
    titulo: "Guias do investidor",
    links: GUIA_SLUGS.map((slug) => ({ label: GUIAS[slug].nome, href: `/${slug}` })),
  },
  {
    titulo: "ARI comparado",
    links: COMPARATIVOS.map((c) => ({ label: `ARI ou ${c.nome}`, href: `/${c.slug}` })),
  },
];

function LinkDoRodape({ l }: { l: LinkRodape }) {
  if (l.externo) {
    return (
      <a href={l.href} target="_blank" rel="noopener noreferrer" className={s.link}>
        {l.label} <span aria-hidden>↗</span>
      </a>
    );
  }
  if (l.href.startsWith("mailto:")) {
    return (
      <a href={l.href} className={s.link}>
        {l.label}
      </a>
    );
  }
  return (
    <Link href={l.href} className={s.link}>
      {l.label}
    </Link>
  );
}

export default function Footer() {
  return (
    <div className={s.fundo}>
      <footer id="contato" className={s.rodape}>
        <div className={s.grade}>
          <div className={s.chamada}>
            <p className={s.chamadaTitulo}>
              Fale com a ARCK1PRO.
              <span> Damos sequência à sua qualificação.</span>
            </p>
            <FooterCta className={s.cta} />
          </div>

          <nav className={s.colunas} aria-label="Rodapé">
            {COLUNAS.map((col) => (
              <div key={col.titulo}>
                <p className={s.colunaTitulo}>{col.titulo}</p>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <LinkDoRodape l={l} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className={s.colunaTitulo}>Endereço</p>
              <address className={s.endereco}>
                Av. João Manoel Jacques, 160
                <br />
                Sala 1Z · Balneário Perequê
                <br />
                Porto Belo, SC
              </address>
            </div>
          </nav>
        </div>

        <nav className={s.mapa} aria-label="Mapa do site">
          {MAPA.map((grupo) => (
            <div key={grupo.titulo}>
              <p className={s.colunaTitulo}>{grupo.titulo}</p>
              <ul>
                {grupo.links.map((l) => (
                  <li key={l.href}>
                    <LinkDoRodape l={l} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className={s.legal}>
          <div>
            <p>© {new Date().getFullYear()} ARCK1PRO · Primeira estruturadora de incorporações do litoral catarinense.</p>
            <p>
              {EMPRESA.razaoSocial} · CNPJ {EMPRESA.cnpj} · {EMPRESA.endereco.cidade}/{EMPRESA.endereco.uf}
            </p>
            <p className={s.aviso}>{AVISO_REGULATORIO}</p>
          </div>
          <VoltarAoTopo className={s.topo} />
        </div>

        <p aria-hidden className={s.marca}>
          ARCK<span>1</span>PRO
        </p>
      </footer>
    </div>
  );
}
