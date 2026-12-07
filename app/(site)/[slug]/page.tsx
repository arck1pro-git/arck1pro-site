import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import RouteHero from '@/app/components/RouteHero'
import s from './comparativo.module.css'
import { pageMetadata } from '@/lib/seo'
import BreadcrumbJsonLd from '@/app/components/BreadcrumbJsonLd'
import AriFaq from '@/app/(site)/ari/AriFaq'
import { comparativoFaqs } from '@/lib/comparativos-faq'
import { SITE_URL, absoluteUrl, jsonLdString } from '@/lib/site'
import { planejarLinks } from '@/lib/links-paginas'
import TextoLinkado from '@/app/components/TextoLinkado'
import {
  ARI,
  COMPARATIVOS,
  DIMENSOES,
  ROTULO_DIMENSAO,
  getComparativo,
} from '@/lib/comparativos'

// As 10 rotas saem prerenderizadas no build a partir do próprio módulo de dados.
// dynamicParams = false para um slug inventado cair em 404 em vez de tentar
// renderizar sob demanda uma comparação que não existe.
export const dynamicParams = false

export function generateStaticParams() {
  return COMPARATIVOS.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const c = getComparativo(slug)
  if (!c) return {}

  // pageMetadata usa title absoluto: a marca vai escrita aqui e o template do
  // layout não a repete. og:image e twitter saem de lá também.
  return pageMetadata({
    title: `${c.nome} ou ARI? Comparativo · ARCK1PRO`,
    description: c.metaDescription,
    path: `/${c.slug}`,
    type: 'article',
  })
}

export default async function ComparativoPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const c = getComparativo(slug)
  if (!c) notFound()

  // A tabela lista apenas os critérios em que o ARI leva vantagem. O título da
  // seção diz isso com todas as letras, para o recorte ficar explícito ao leitor.
  const criterios = DIMENSOES.filter((d) => c.vantagem[d] === 'ari')
  const faqs = comparativoFaqs(c)
  // Um plano para a página inteira: dissertação e depois os cards do fecho.
  const links = planejarLinks(
    [...c.dissertacao.paragrafos, ...c.porqueGanha.map((p) => p.texto)],
    `/${c.slug}`,
  )
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(`/${c.slug}`)}#faq`,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <main className={s.main}>
      <BreadcrumbJsonLd items={[{ name: `${c.nome} ou ARI`, path: `/${c.slug}` }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      {/* A mesma RouteHero das outras rotas internas, na escala grande da
          home. O marginTop negativo que puxa a hero para trás do header fica
          no <main>. */}
      <RouteHero
        escala="grande"
        titulo={<>{c.nome} ou ARI?</>}
        texto={c.chamada}
        acoes={
          <>
            <Link href="/ari#comercial" className="ds-pill ds-pill--branco">
              Solicitar qualificação <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
            </Link>
            <a href="#comparativo" className={`ds-pill ${s.pillContorno}`}>
              Ver o comparativo ↓
            </a>
          </>
        }
      />

      {/* Tabela num card de 24px sobre a seção branca. */}
      <section id="comparativo" className="ds-secao scroll-mt-[80px]">
        <div className="ds-container reveal">
          <div className={s.cabeca}>
            <h2 className={`ds-h2 ${s.titulo}`}>Onde o ARI leva vantagem sobre {c.nome}</h2>
          </div>

          <div
            className={s.tabelaCard}
            // Rola sozinho no telefone; tabIndex para quem rola pelo teclado.
            tabIndex={0}
            role="region"
            aria-label={`Critérios em que o ARI leva vantagem sobre ${c.nome}`}
          >
            <table className={s.tabela}>
              <caption className="sr-only">
                Critérios em que o ARI leva vantagem sobre {c.nome}
              </caption>
              <thead>
                <tr>
                  <th scope="col">Critério</th>
                  <th scope="col">{c.nome}</th>
                  <th scope="col" className={s.ari}>
                    ARI
                  </th>
                </tr>
              </thead>
              <tbody>
                {criterios.map((d) => (
                  <tr key={d}>
                    <th scope="row">{ROTULO_DIMENSAO[d]}</th>
                    <td>{c.alternativa[d]}</td>
                    <td className={s.ari}>{ARI[d]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Texto corrido: a tabela resolve a leitura rápida e este bloco a
          leitura atenta, com o argumento inteiro de cada comparação. */}
      <section className="ds-secao ds-secao--cinza">
        <div className={`ds-container reveal ${s.dissertacao}`}>
          <h2 className="ds-h2">{c.dissertacao.titulo}</h2>
          <div className={s.paragrafos}>
            {c.dissertacao.paragrafos.map((p, i) => (
              <p key={i}>
                <TextoLinkado texto={p} link={links[i]} />
              </p>
            ))}
          </div>
        </div>

        {/* Perguntas frequentes com os mesmos dados da tabela: formato que
            buscadores e assistentes de IA extraem e citam. */}
        <div className={`ds-container reveal ds-faq ${s.faq}`}>
          <h2 className="ds-h2">Perguntas frequentes</h2>
          <AriFaq items={faqs} />
        </div>
      </section>

      {/* Os motivos em colunas separadas por linhas finas. */}
      <section className="ds-secao">
        <div className="ds-container reveal">
          <div className={s.cabeca}>
            <h2 className="ds-h2">Por que o ARI ganha</h2>
          </div>

          <ol className="ds-colunas" style={{ '--cols': 3 } as React.CSSProperties}>
            {c.porqueGanha.map((p, i) => (
              <li key={p.titulo} className="ds-coluna">
                <span className={s.numero} aria-hidden>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="ds-h3">{p.titulo}</h3>
                <p className="ds-texto">
                  <TextoLinkado texto={p.texto} link={links[c.dissertacao.paragrafos.length + i]} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Chamada final, centrada, em seção cinza. */}
      <section className="ds-secao ds-secao--cinza">
        <div className="ds-container reveal">
          <div className="ds-topo--centro">
            <h2 className="ds-h2">O ARI opera por seleção</h2>
            <p className={`ds-lead ${s.chamadaTexto}`}>
              São de 8 a 17 investidores por operação. Envie sua candidatura e nossa equipe de
              estruturação avalia o seu perfil antes de apresentar a operação disponível.
            </p>
            <div className={s.acoes}>
              <Link href="/ari#comercial" className="ds-pill">
                Solicitar qualificação <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
              </Link>
              <Link href="/ari" className="ds-pill ds-pill--claro" style={{ height: 48 }}>
                Entender o ARI a fundo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
