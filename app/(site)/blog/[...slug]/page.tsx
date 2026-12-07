import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import RouteHero from '@/app/components/RouteHero'
import AutorBox from '@/app/components/AutorBox'
import s from '../blog.module.css'
import {
  getAllPosts,
  getPostBySlug,
  getSlugById,
  postImage,
  postSlug,
  publishedAt,
  resolveImageUrl,
  type Post,
  type PostDetail,
} from '@/lib/airticles'
import { articleText, cleanArticleHtml, leadText, truncate } from '@/lib/article-html'
import { faqJsonLd } from '@/lib/article-faq'
import { addContextualLinks, type LinkTarget } from '@/lib/internal-links'
import { relatedPosts } from '@/lib/related-posts'
import {
  AVISO_REGULATORIO,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  jsonLdString,
} from '@/lib/site'
import { AUTOR_ORGANIZACAO } from '@/lib/empresa'
import { WHATSAPP_URL } from '@/lib/contato'

type Params = Promise<{ slug: string[] }>

function formatDate(iso: string | null | undefined) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** Data de revisão do post. O updatedAt da API é o carimbo do registro no CMS e
 *  em boa parte do acervo é anterior à data editorial (scheduledAt): declarar
 *  dateModified antes de datePublished é contraditório para o schema, então
 *  vale o mais recente dos dois. */
function dataRevisao(post: PostDetail, publicado: string): string {
  const candidatos = [post.updatedAt, publicado].filter(Boolean) as string[]
  return candidatos.reduce((a, b) => (Date.parse(b) > Date.parse(a) ? b : a))
}

/** Prerenderiza no build a URL canônica de cada post no ar. `dynamicParams`
 *  segue no padrão (true), então um post novo continua respondendo antes do
 *  próximo build, e uma falha da API aqui não derruba o build: cai no
 *  comportamento sob demanda. */
export async function generateStaticParams() {
  try {
    const posts = await getAllPosts()
    return posts.map((post) => ({ slug: [postSlug(post)] }))
  } catch {
    return []
  }
}

// Para os metadados, falha da API só omite os campos; a página em si decide
// entre 404 (post comprovadamente inexistente) e erro 5xx (API indisponível).
async function loadPostForMetadata(first: string): Promise<PostDetail | null> {
  try {
    return await getPostBySlug(first)
  } catch {
    return null
  }
}

function describe(post: PostDetail, html: string): string {
  const fromApi = post.metaDescription?.trim()
  return truncate(fromApi || leadText(html), 158)
}

// Antes esta rota não tinha generateMetadata e herdava tudo do layout: title e
// description da home e canonical "/", o que fazia cada post se declarar cópia
// da página inicial para o Google.
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const [first] = slug
  if (/^\d+$/.test(first)) return {} // URL legada: a página redireciona

  const post = await loadPostForMetadata(first)
  if (!post) return {}

  const path = `/blog/${postSlug(post)}`
  const { html } = cleanArticleHtml(post.html)
  const description = describe(post, html)
  const image = postImage(post)
  const publicado = publishedAt(post)

  return {
    // Título longo vira absoluto para o sufixo da marca não empurrar o fim do
    // título para fora do resultado de busca.
    title: post.title.length > 55 ? { absolute: post.title } : post.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      siteName: SITE_NAME,
      url: path,
      title: post.title,
      description,
      publishedTime: publicado,
      modifiedTime: dataRevisao(post, publicado),
      authors: [SITE_NAME],
      section: post.category ?? undefined,
      images: image ? [{ url: image, alt: post.title }] : [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [image ?? OG_IMAGE.url],
    },
  }
}

function articleJsonLd(post: PostDetail, description: string, wordCount: number) {
  const url = absoluteUrl(`/blog/${postSlug(post)}`)
  const image = postImage(post) ?? absoluteUrl(OG_IMAGE.url)
  const keywords = [post.mainKeyword, ...(post.secondaryKeywords ?? [])].filter(Boolean).join(', ')
  const publicado = publishedAt(post)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description,
        image,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        datePublished: publicado,
        dateModified: dataRevisao(post, publicado),
        // Autoria da organização, com o @id do grafo do layout (razão social,
        // CNPJ e fundadores).
        author: AUTOR_ORGANIZACAO,
        publisher: { '@id': `${SITE_URL}/#organization` },
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
        inLanguage: 'pt-BR',
        ...(post.category ? { articleSection: post.category } : {}),
        ...(keywords ? { keywords } : {}),
        wordCount,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  }
}

// Lista completa para relacionados e links internos. Se a API falhar aqui, o
// artigo sai sem eles em vez de quebrar.
async function loadAllPosts(): Promise<Post[]> {
  try {
    return await getAllPosts()
  } catch {
    return []
  }
}

function hasFaqPage(blocks: unknown[]): boolean {
  return blocks.some((b) => {
    const type = (b as { '@type'?: unknown } | null)?.['@type']
    return Array.isArray(type) ? type.includes('FAQPage') : type === 'FAQPage'
  })
}

// Links contextuais para páginas fixas e para posts no ar (pelo id da Airticles).
function linkArticle(html: string, post: PostDetail, all: Post[]): string {
  const hrefById = new Map(all.map((p) => [p.id, `/blog/${postSlug(p)}`]))
  const resolve = (target: LinkTarget) =>
    'href' in target ? target.href : hrefById.get(target.postId) ?? null
  return addContextualLinks(html, { selfHref: `/blog/${postSlug(post)}`, resolve })
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params
  const [first, ...rest] = slug

  // URLs antigas /blog/<id> e /blog/<id>/<slug>: 308 para a URL só com slug.
  if (/^\d+$/.test(first)) {
    let legacySlug: string | null = null
    try {
      legacySlug = await getSlugById(first)
    } catch {
      // cai no 404 abaixo
    }
    if (legacySlug) permanentRedirect(`/blog/${legacySlug}`)
  }

  // Sem try/catch de propósito: se a API cair, o erro vira 5xx (temporário para
  // o Google) em vez de um 404 que tiraria um post real do índice.
  const post = await getPostBySlug(first)
  if (!post) notFound()

  // Segmento extra depois do slug (link torto, tracking) volta para a canônica.
  if (rest.length > 0) permanentRedirect(`/blog/${postSlug(post)}`)

  const { html: cleanHtml, jsonLd: articleOwnJsonLd } = cleanArticleHtml(post.html)
  const bodyText = articleText(cleanHtml)
  const description = describe(post, cleanHtml)
  const wordCount = bodyText ? bodyText.split(' ').length : 0
  const coverUrl = resolveImageUrl(post.coverImageUrl)
  const all = await loadAllPosts()
  const related = all.length > 0 ? relatedPosts(all, post.id, 3) : []
  const html = linkArticle(cleanHtml, post, all)
  const faq = hasFaqPage(articleOwnJsonLd)
    ? null
    : faqJsonLd(cleanHtml, absoluteUrl(`/blog/${postSlug(post)}`))
  const publicado = publishedAt(post)
  const revisado = dataRevisao(post, publicado)
  const dataPublicacao = formatDate(publicado)

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(articleJsonLd(post, description, wordCount)) }}
      />
      {/* Dados estruturados que o próprio artigo traz (FAQPage, por exemplo). */}
      {articleOwnJsonLd.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(block) }}
        />
      ))}
      {/* Seção visível de perguntas frequentes como FAQPage. */}
      {faq && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faq) }} />
      )}

      {/* Categoria, título e data viram a hero: é a mesma peça que /ari, /sobre,
          /portobelo e /blog usam. */}
      <RouteHero
        eyebrow={post.category ?? undefined}
        titulo={post.title}
        texto={dataPublicacao ? `${dataPublicacao} · por ${SITE_NAME}` : `Por ${SITE_NAME}`}
      />

      <section className="ds-secao">
        {/* 680px com o corpo em 18px: ~70 caracteres por linha. */}
        <article className={`reveal ${s.artigo}`}>
          {/* Trilha em texto, par visível do BreadcrumbList do schema. */}
          <nav aria-label="Trilha de navegação" className="ds-meta">
            <ol className={s.trilha}>
              <li>
                <Link href="/">Início</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/blog">Blog</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className={s.trilhaAtual}>
                {truncate(post.title, 60)}
              </li>
            </ol>
          </nav>

          {/* Autoria e datas visíveis, as mesmas do BlogPosting. */}
          <p className={`ds-meta ${s.autoria}`}>
            Por <strong>{SITE_NAME}</strong>
            {dataPublicacao && <> · publicado em {dataPublicacao}</>}
            {revisado !== publicado && <> · revisado em {formatDate(revisado)}</>}
          </p>

          {coverUrl && (
            <div className={s.capa}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverUrl}
                alt={post.title}
                width={1280}
                height={720}
                // Capa é o maior elemento da primeira dobra do texto: entra
                // com prioridade alta, ao contrário das imagens do corpo.
                fetchPriority="high"
              />
            </div>
          )}

          <div
            className={s.prosa}
            // HTML limpo pela article-html e com os links contextuais internos.
            dangerouslySetInnerHTML={{ __html: html }}
          />

          {/* Quem publica: razão social, CNPJ e fundadores (E-E-A-T). */}
          <div className={s.autor}>
            <AutorBox />
          </div>

          {/* Chamada no fim do texto, com o aviso que o produto exige. */}
          <aside className={`ds-card ${s.chamada}`}>
            <h2 className="ds-h3" style={{ fontSize: 24, letterSpacing: '-0.01em' }}>
              Quer ver esse método aplicado ao seu capital?
            </h2>
            <p className="ds-texto">
              O <Link href="/ari">ARI</Link> é o ativo que a ARCK1PRO estrutura via SCP, com
              garantia real de 200% em unidades registradas em cartório. Use o{' '}
              <Link href="/simulador">simulador</Link> para ver o retorno por capital e prazo.
            </p>
            <div className={s.chamadaAcoes}>
              <Link href="/ari" className="ds-pill">
                Conheça o ARI <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
              </Link>
              <Link href="/simulador" className="ds-pill ds-pill--claro" style={{ height: 48 }}>
                Simule seu retorno
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-pill ds-pill--claro"
                style={{ height: 48 }}
              >
                Falar no WhatsApp
              </a>
            </div>
            <p className={`ds-meta ${s.aviso}`}>{AVISO_REGULATORIO}</p>
          </aside>

          {/* Outros posts do mesmo assunto: sem este bloco nenhum post linkava
              outro. */}
          {related.length > 0 && (
            <aside aria-labelledby="relacionados" className={s.irmaos}>
              <h2 id="relacionados" className="ds-h3" style={{ fontSize: 24, letterSpacing: '-0.01em' }}>
                Continue lendo
              </h2>
              <ul className={s.irmaosLista}>
                {related.map((p) => (
                  <li key={p.id}>
                    <Link href={`/blog/${postSlug(p)}`} className={s.indiceLink}>
                      {p.title}
                      <time dateTime={publishedAt(p)}>{formatDate(publishedAt(p))}</time>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <Link href="/blog" className={`ds-pill ds-pill--claro ${s.voltar}`}>
            <span aria-hidden>←</span> Ver todos os artigos
          </Link>
        </article>
      </section>
    </main>
  )
}
