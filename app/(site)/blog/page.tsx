import type { Metadata } from 'next'
import Link from 'next/link'
import {
  apiUrl,
  getPublishedPosts,
  postDate,
  postSlug,
  type Post,
} from '@/lib/airticles'
import { OG_IMAGE, ORGANIZATION_ID, SITE_NAME, SITE_URL } from '@/lib/site'
import BlogList from './BlogList'
import RouteHero from '@/app/components/RouteHero'
import s from './blog.module.css'

export const metadata: Metadata = {
  title: 'Blog — Inteligência Imobiliária Aplicada',
  description:
    'Conteúdo técnico sobre incorporação, estruturação de capital e mercado imobiliário. Leitura para investidor qualificado e corretor de alto padrão.',
  alternates: { canonical: '/blog' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: SITE_NAME,
    url: '/blog',
    title: 'Blog ARCK1PRO — Inteligência Imobiliária Aplicada',
    description:
      'Conteúdo técnico sobre incorporação, estruturação de capital e mercado imobiliário do litoral catarinense.',
    images: [OG_IMAGE],
  },
}

function extractImage(post: Post): string | null {
  const direta = apiUrl(post.coverImageUrl ?? null)
  if (direta) return direta
  const match = post.html?.match(/<img[^>]+src=["']([^"']+)["']/i)
  return match ? apiUrl(match[1]) : null
}

// Data curta nos cards, no mesmo formato dos artigos da home.
const formatoData = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Sao_Paulo',
})

function dataCurta(post: Post): string | null {
  const d = postDate(post)
  if (!d) return null
  const data = new Date(d)
  return Number.isNaN(data.getTime()) ? null : formatoData.format(data)
}

export default async function BlogPage() {
  let posts: Post[] = []

  try {
    // getPublishedPosts, e não getPosts: a API corta a listagem em 50 itens por
    // página, e era por isso que os 7 posts mais antigos não apareciam aqui.
    // O filtro também tira os agendados, cuja data editorial é futura.
    posts = await getPublishedPosts()
  } catch {
    // silently fail — empty state shown below
  }

  const cards = posts.map((post) => ({
    id: post.id,
    slug: postSlug(post),
    title: post.title,
    mainKeyword: post.mainKeyword ?? null,
    imageUrl: extractImage(post),
    data: dataCurta(post),
  }))

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blog#blog`,
        url: `${SITE_URL}/blog`,
        name: 'Blog ARCK1PRO',
        description:
          'Conteúdo técnico sobre incorporação, estruturação de capital e mercado imobiliário do litoral catarinense.',
        publisher: { '@id': ORGANIZATION_ID },
        inLanguage: 'pt-BR',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/blog#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        ],
      },
    ],
  }

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <RouteHero escala="grande" titulo={<>Investidor que se informa investe melhor</>} />

      {/* Grade de artigos em seção branca, no desenho do blog da salte. */}
      <section className="ds-secao">
        <div className="ds-container reveal">
          <BlogList posts={cards} />
        </div>
      </section>

      {/* Índice completo, renderizado no servidor.
          A grade de cards é um componente de cliente que mostra 12 por
          página: só esses 12 chegavam no HTML, e os outros 40 artigos não
          tinham link nenhum apontando para eles em página alguma do site —
          o motivo de 56 URLs constarem como "detectada, mas não indexada".
          Este bloco põe o acervo inteiro a um clique da listagem. */}
      {cards.length > 0 && (
        <section className="ds-secao ds-secao--cinza">
          <nav aria-label="Todos os artigos" className="ds-container">
            <div className="ds-topo">
              <h2 className="ds-h2">Todos os artigos</h2>
              <p className="ds-lead">
                {cards.length} publicações, da mais recente para a mais antiga.
              </p>
            </div>

            <ul className={s.indice}>
              {posts.map((post) => (
                <li key={post.id}>
                  <Link href={`/blog/${postSlug(post)}`} className={s.indiceLink}>
                    {post.title}
                    <time dateTime={postDate(post) ?? undefined}>
                      {postDate(post)
                        ? new Date(postDate(post) as string).toLocaleDateString('pt-BR', {
                            month: 'long',
                            year: 'numeric',
                          })
                        : ''}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>
      )}
    </main>
  )
}
