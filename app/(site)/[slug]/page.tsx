import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import RouteHero from '@/app/components/RouteHero'
import s from './comparativo.module.css'
import { OG_IMAGE } from '@/lib/site'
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

  // Sem a marca no título da aba: o template do layout (`%s · ARCK1PRO`) já a
  // acrescenta, e com ela aqui a aba saía "… Comparativo · ARCK1PRO · ARCK1PRO".
  // O og:title não passa pelo template, então ali a marca vai escrita, como no
  // /ari e no /portobelo.
  const title = `${c.nome} ou ARI? Comparativo`
  return {
    title,
    description: c.metaDescription,
    alternates: { canonical: `/${c.slug}` },
    openGraph: {
      title: `${title} · ARCK1PRO`,
      description: c.metaDescription,
      url: `/${c.slug}`,
      type: 'article',
      // Declarar openGraph aqui substitui o bloco inteiro do layout, e não só
      // os campos repetidos: sem esta linha as 10 comparações saíam sem
      // og:image e eram compartilhadas sem preview.
      images: [OG_IMAGE],
    },
  }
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

  return (
    <main className={s.main}>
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
              <p key={i}>{p}</p>
            ))}
          </div>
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
                <p className="ds-texto">{p.texto}</p>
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
