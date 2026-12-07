import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/seo'
import { getAllPosts, postImage, postSlug, publishedAt, type Post } from '@/lib/airticles'
import { ORGANIZATION_ID, SITE_URL, jsonLdString } from '@/lib/site'
import BlogList, { type BlogCard } from './BlogList'
import RouteHero from '@/app/components/RouteHero'
import BreadcrumbJsonLd from '@/app/components/BreadcrumbJsonLd'
import { BLOG_PER_PAGE, blogPageHref, parsePagina } from './paginacao'
import s from './blog.module.css'

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

const TITULO = 'Blog ARCK1PRO: Inteligência Imobiliária Aplicada'
const DESCRICAO =
  'Conteúdo técnico sobre incorporação, estruturação de capital e mercado imobiliário do litoral catarinense, para investidor qualificado.'
const DESCRICAO_SOCIAL =
  'Conteúdo técnico sobre incorporação, estruturação de capital e mercado imobiliário do litoral catarinense.'

// Cada página da listagem é canônica de si mesma: /blog?pagina=2 aponta para
// ela própria, não para /blog, senão o Google descarta os links que só ela tem.
export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams
}): Promise<Metadata> {
  const pagina = parsePagina((await searchParams).pagina) ?? 1
  const sufixo = pagina > 1 ? ` (página ${pagina})` : ''
  return pageMetadata({
    title: `${TITULO}${sufixo}`,
    // Página N com description própria: sem isso as 5 páginas da listagem
    // compartilhavam o mesmo texto.
    description: pagina > 1 ? `${DESCRICAO} Página ${pagina}.` : DESCRICAO,
    ogDescription: DESCRICAO_SOCIAL,
    path: blogPageHref(pagina),
  })
}

// Data curta nos cards, no mesmo formato dos artigos da home.
const formatoData = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Sao_Paulo',
})

const formatoMesAno = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
  timeZone: 'America/Sao_Paulo',
})

function formatar(iso: string | null | undefined, formato: Intl.DateTimeFormat): string | null {
  if (!iso) return null
  const data = new Date(iso)
  return Number.isNaN(data.getTime()) ? null : formato.format(data)
}

export default async function BlogPage({ searchParams }: { searchParams: SearchParams }) {
  const pagina = parsePagina((await searchParams).pagina)
  if (pagina === null) notFound()

  // Sem try/catch de propósito: com a API fora, a listagem responde 5xx
  // (temporário) em vez de um 200 vazio que o Google leria como blog sem posts.
  const posts: Post[] = await getAllPosts()

  // Página além da última só existiria como duplicata vazia.
  const totalPages = Math.max(1, Math.ceil(posts.length / BLOG_PER_PAGE))
  if (pagina > totalPages) notFound()

  const cards: BlogCard[] = posts.map((post) => ({
    id: post.id,
    slug: postSlug(post),
    title: post.title,
    mainKeyword: post.mainKeyword ?? null,
    imageUrl: postImage(post),
    data: formatar(publishedAt(post), formatoData),
  }))

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}/blog`,
    name: 'Blog ARCK1PRO',
    description: DESCRICAO_SOCIAL,
    publisher: { '@id': ORGANIZATION_ID },
    inLanguage: 'pt-BR',
  }

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(blogJsonLd) }}
      />
      <BreadcrumbJsonLd items={[{ name: 'Blog', path: '/blog' }]} />

      <RouteHero escala="grande" titulo={<>Investidor que se informa investe melhor</>} />

      {/* Grade de artigos em seção branca, no desenho do blog da salte. */}
      <section className="ds-secao">
        <div className="ds-container reveal">
          <BlogList pagina={pagina} posts={cards} />
        </div>
      </section>

      {/* Índice completo, renderizado no servidor, só na primeira página: põe o
          acervo inteiro a um clique da listagem. As páginas ?pagina=N já linkam
          os seus 12 posts e não precisam repetir a lista toda. */}
      {pagina === 1 && posts.length > 0 && (
        <section className="ds-secao ds-secao--cinza">
          <nav aria-label="Todos os artigos" className="ds-container">
            <div className="ds-topo">
              <h2 className="ds-h2">Todos os artigos</h2>
              <p className="ds-lead">
                {posts.length} publicações, da mais recente para a mais antiga.
              </p>
            </div>

            <ul className={s.indice}>
              {posts.map((post) => {
                const iso = publishedAt(post)
                return (
                  <li key={post.id}>
                    <Link href={`/blog/${postSlug(post)}`} className={s.indiceLink}>
                      {post.title}
                      <time dateTime={iso}>{formatar(iso, formatoMesAno) ?? ''}</time>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </section>
      )}
    </main>
  )
}
