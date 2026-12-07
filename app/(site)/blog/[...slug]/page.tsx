import type { Metadata } from 'next'
import Link from 'next/link'
import RouteHero from '@/app/components/RouteHero'
import s from '../blog.module.css'
import { notFound, permanentRedirect } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import {
  apiUrl,
  getAllPosts,
  getPostBySlug,
  getPublishedPosts,
  getSlugById,
  isPublicado,
  postDate,
  postDescription,
  postSlug,
  prepararArtigo,
  relacionados,
  type Artigo,
  type Post,
  type PostDetail,
} from '@/lib/airticles'
import {
  AVISO_REGULATORIO,
  OG_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site'
import { WHATSAPP_URL } from '@/lib/contato'

function formatDate(iso: string | null) {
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
function dataRevisao(post: PostDetail, publicado: string | null): string | null {
  const candidatos = [post.updatedAt, publicado].filter(Boolean) as string[]
  if (candidatos.length === 0) return null
  return candidatos.reduce((a, b) => (Date.parse(b) > Date.parse(a) ? b : a))
}

/** Prerenderiza no build a URL canônica de cada post publicado. Antes toda
 *  visita a um artigo era renderizada sob demanda, com três chamadas à API no
 *  caminho da resposta — TTFB alto justamente nas 54 páginas que precisam ser
 *  rastreadas. `dynamicParams` segue no padrão (true), então um post novo
 *  continua respondendo antes do próximo build, e uma falha da API aqui não
 *  derruba o build: cai no comportamento sob demanda de antes. */
export async function generateStaticParams() {
  try {
    const posts = await getPublishedPosts()
    return posts.map((post) => ({ slug: [postSlug(post)] }))
  } catch {
    return []
  }
}

type Resolucao =
  | { tipo: 'post'; post: PostDetail; canonico: string }
  | { tipo: 'redireciona'; destino: string }
  | { tipo: 'ausente' }

/** Resolve a rota para um post, ou diz para onde ela deveria redirecionar.
 *  generateMetadata e o componente chamam a mesma função: os fetches são
 *  memoizados, então isso não dobra o custo. */
async function resolver(slug: string[]): Promise<Resolucao> {
  const [first, ...rest] = slug

  // URLs antigas /blog/<id> e /blog/<id>/<slug>: 308 para a URL só com slug.
  if (/^\d+$/.test(first)) {
    let legacySlug: string | null = null
    try {
      legacySlug = await getSlugById(first)
    } catch {
      // cai no 404 abaixo
    }
    return legacySlug
      ? { tipo: 'redireciona', destino: `/blog/${legacySlug}` }
      : { tipo: 'ausente' }
  }

  let post: PostDetail | null = null
  try {
    post = await getPostBySlug(first)
  } catch {
    return { tipo: 'ausente' }
  }
  if (!post) return { tipo: 'ausente' }

  const canonico = postSlug(post)

  // Segmento extra depois do slug (link torto, tracking) ou pedido por um
  // endereço antigo do post: volta para a canônica com 308.
  if (rest.length > 0 || first !== canonico) {
    return { tipo: 'redireciona', destino: `/blog/${canonico}` }
  }

  return { tipo: 'post', post, canonico }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata> {
  const { slug } = await params
  const resolvido = await resolver(slug)
  if (resolvido.tipo !== 'post') return {}

  const { post, canonico } = resolvido
  const artigo = prepararArtigo(post.html)
  const description = postDescription(post, artigo)
  const url = `/blog/${canonico}`
  const capa = apiUrl(post.coverImageUrl)
  const publicado = postDate(post)

  return {
    title: post.title,
    description,
    // A canônica de cada post é o próprio post. Antes desta função a rota não
    // declarava metadata nenhuma e herdava a do layout raiz: os 50 artigos
    // saíam com o title, a description e a canônica da home, ou seja, cada um
    // dizia ao Google que a versão principal dele era a página inicial.
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      siteName: SITE_NAME,
      url,
      title: post.title,
      description,
      publishedTime: publicado ?? undefined,
      modifiedTime: dataRevisao(post, publicado) ?? undefined,
      authors: [SITE_NAME],
      images: [{ url: capa ?? OG_IMAGE, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [capa ?? OG_IMAGE],
    },
    // Post agendado continua acessível por link direto, mas fora do índice:
    // a data editorial dele ainda não chegou.
    robots: isPublicado(post) ? undefined : { index: false, follow: true },
  }
}

function jsonLd(post: PostDetail, canonico: string, artigo: Artigo, description: string) {
  const url = `${SITE_URL}/blog/${canonico}`
  const capa = apiUrl(post.coverImageUrl)
  const publicado = postDate(post)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        url,
        headline: post.title,
        description,
        ...(capa ? { image: capa } : {}),
        datePublished: publicado ?? undefined,
        dateModified: dataRevisao(post, publicado) ?? undefined,
        // A Airticles não atribui autoria por artigo, e inventar um nome de
        // pessoa seria falso. A organização é autor válido para o schema.
        author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME },
        publisher: { '@id': ORGANIZATION_ID },
        isPartOf: { '@id': `${SITE_URL}/blog#blog` },
        inLanguage: 'pt-BR',
        ...(post.category ? { articleSection: post.category } : {}),
        ...(post.mainKeyword ? { keywords: post.mainKeyword } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
      // As perguntas frequentes já vêm escritas no fim do artigo. Declará-las
      // como FAQPage é o que as torna elegíveis a citação em resposta de IA.
      ...(artigo.faq.length > 0
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: artigo.faq.map((item) => ({
                '@type': 'Question',
                name: item.pergunta,
                acceptedAnswer: { '@type': 'Answer', text: item.resposta },
              })),
            },
          ]
        : []),
    ],
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const { slug } = await params
  const resolvido = await resolver(slug)

  if (resolvido.tipo === 'redireciona') permanentRedirect(resolvido.destino)
  if (resolvido.tipo !== 'post') notFound()

  const { post, canonico } = resolvido

  // A lista inteira serve a duas coisas: reescrever para dentro do site os
  // links que o artigo faz para outros artigos e montar o bloco de irmãos.
  let todos: Post[] = []
  try {
    todos = await getAllPosts()
  } catch {
    // sem relacionados quando a API não responde; o artigo ainda renderiza
  }

  const artigo = prepararArtigo(post.html, todos)
  const description = postDescription(post, artigo)
  const irmaos = relacionados(post, todos)
  const coverUrl = apiUrl(post.coverImageUrl)
  const publicado = postDate(post)
  const revisado = dataRevisao(post, publicado)

  return (
    <main className={s.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd(post, canonico, artigo, description)),
        }}
      />

      {/* Categoria, título e data saíram do topo do corpo e viram a hero: é a
          mesma cópia, na mesma peça que /ari, /sobre, /portobelo e /blog usam. */}
      <RouteHero
        eyebrow={post.category ?? undefined}
        titulo={post.title}
        texto={formatDate(publicado)}
      />

      <section className="ds-secao">
        {/* 680px com o corpo em 18px: ~70 caracteres por linha. */}
        <article className={`reveal ${s.artigo}`}>
          {/* Trilha em texto, par visível do BreadcrumbList do schema. */}
          <nav aria-label="Trilha de navegação" className={`ds-meta ${s.trilha}`}>
            <Link href="/">Início</Link>
            <span aria-hidden>/</span>
            <Link href="/blog">Blog</Link>
          </nav>

          {/* Autoria e datas visíveis, as mesmas do BlogPosting. */}
          <p className={`ds-meta ${s.autoria}`}>
            Por <strong>ARCK1PRO</strong>
            {publicado && <> · publicado em {formatDate(publicado)}</>}
            {revisado && revisado !== publicado && <> · revisado em {formatDate(revisado)}</>}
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
            // Só o conteúdo do <body> do documento que a API devolve, e com os
            // links entre artigos reescritos para as URLs do site.
            dangerouslySetInnerHTML={{ __html: artigo.corpo }}
          />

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
              <Link href="/ari#comercial" className="ds-pill">
                Solicitar qualificação <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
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

          {/* Irmãos do mesmo assunto. Sem este bloco nenhum post linkava outro:
              a listagem só expunha a primeira página de cards e os links que a
              Airticles escreve apontavam para o subdomínio dela. */}
          {irmaos.length > 0 && (
            <section className={s.irmaos}>
              <h2 className="ds-h3" style={{ fontSize: 24, letterSpacing: '-0.01em' }}>
                Continue por aqui
              </h2>
              <ul className={s.irmaosLista}>
                {irmaos.map((irmao) => (
                  <li key={irmao.id}>
                    <Link href={`/blog/${postSlug(irmao)}`} className={s.indiceLink}>
                      {irmao.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <Link href="/blog" className={`ds-pill ds-pill--claro ${s.voltar}`}>
            <span aria-hidden>←</span> Ver todos os artigos
          </Link>
        </article>
      </section>
    </main>
  )
}
