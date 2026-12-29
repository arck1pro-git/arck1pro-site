import Link from 'next/link'
import { FileText } from 'lucide-react'
import { getAllPosts, postSlug } from '@/lib/airticles'

export interface GuiaIncorporacaoItem {
  slug: string
  tituloFallback: string
}

export default async function GuiasIncorporacaoSection({
  itens,
  cinza = false,
}: {
  itens: readonly GuiaIncorporacaoItem[]
  cinza?: boolean
}) {
  const tituloPorSlug = new Map<string, string>()
  try {
    const posts = await getAllPosts()
    for (const post of posts) {
      tituloPorSlug.set(postSlug(post), post.title)
    }
  } catch {
    // Mantém os títulos de fallback caso a API da Airticles esteja indisponível.
  }

  return (
    <section
      aria-labelledby="guias-incorporacao-titulo"
      className={cinza ? 'ds-secao ds-secao--cinza ds-secao--curta' : 'ds-secao ds-secao--curta'}
    >
      <div className="ds-container reveal">
        <div className="ds-topo ds-topo--linha">
          <h2 id="guias-incorporacao-titulo" className="ds-h2">
            Guias para investir em incorporação
          </h2>
          <Link href="/blog" className="ds-pill ds-pill--claro">
            Ver todos os artigos
          </Link>
        </div>

        <ul className="ds-artigos" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {itens.map((item) => {
            const titulo = tituloPorSlug.get(item.slug) ?? item.tituloFallback
            return (
              <li
                key={item.slug}
                className="ds-card"
                style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
              >
                <span className="ds-icone" aria-hidden style={{ marginBottom: 0 }}>
                  <FileText size={16} strokeWidth={1.8} />
                </span>
                <h3 style={{ margin: 0 }}>
                  <Link href={`/blog/${item.slug}`} className="ds-artigo">
                    <span className="ds-artigo__titulo">{titulo}</span>
                  </Link>
                </h3>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
