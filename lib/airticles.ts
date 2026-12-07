import { DESTINO_POR_SLUG_APOSENTADO } from './redirecionamentos'

const API_BASE = 'https://api.airticles.ai'

// A API ignora `limit` acima de 50: pedir 200 devolve a primeira página de 50 e
// `pagination.hasNextPage: true`. Enquanto o código pedia 200 e lia só o que
// voltava, os 7 posts mais antigos (ids 18452 a 18458) ficavam invisíveis ao
// site inteiro — fora da listagem, fora do sitemap e em 404 na própria URL,
// porque a resolução de slug e de id procura nessa mesma lista.
const PAGE_SIZE = 50

// Trava de segurança do laço de paginação: se a API passar a mentir no
// totalPages, o build para aqui em vez de girar sem fim.
const MAX_PAGINAS = 20

export function apiUrl(path: string | null): string | null {
  if (!path) return null
  return path.startsWith('http') ? path : `${API_BASE}${path}`
}

function apiKey() {
  const key = process.env.BLOG_API
  if (!key) throw new Error('BLOG_API env var is missing')
  return key
}

export interface Post {
  id: number
  title: string
  slug: string | null // a API vem mandando null; use postSlug() para a URL
  status: string
  createdAt: string
  updatedAt: string
  scheduledAt: string | null
  mainKeyword: string
  secondaryKeywords: string[]
  html?: string
  coverImageUrl?: string | null
  /** Meta description escrita na Airticles. Vem na listagem e no detalhe. */
  metaDescription?: string | null
}

export interface PostDetail extends Post {
  html: string
  coverImageUrl: string | null
  category: string
  // O endpoint de detalhe manda a data em snake_case (e não manda scheduledAt).
  scheduled_at?: string | null
}

export interface PostsResponse {
  projectId: number
  count: number
  items: Post[]
  pagination: {
    currentPage: number
    totalPages: number
    totalItems: number
    limit: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
}

export async function getPosts(params?: Record<string, string>): Promise<PostsResponse> {
  const url = new URL(`${API_BASE}/api/posts`)
  if (params) {
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v)
  }
  const res = await fetch(url.toString(), {
    headers: { 'X-API-Key': apiKey() },
    next: { revalidate: 300 },
  })
  if (!res.ok) throw new Error(`Airticles API error: ${res.status}`)
  return res.json()
}

/** Todos os posts do projeto, percorrendo as páginas da API. É esta função, e
 *  não getPosts, que as rotas devem usar: é a única que enxerga o acervo
 *  inteiro. Os fetches são memoizados pelo Next dentro do mesmo render. */
export async function getAllPosts(): Promise<Post[]> {
  const primeira = await getPosts({ limit: String(PAGE_SIZE) })
  const items = [...primeira.items]

  const totalPaginas = Math.min(primeira.pagination?.totalPages ?? 1, MAX_PAGINAS)
  for (let pagina = 2; pagina <= totalPaginas; pagina++) {
    const proxima = await getPosts({ limit: String(PAGE_SIZE), page: String(pagina) })
    if (proxima.items.length === 0) break
    items.push(...proxima.items)
  }

  return items
}

/** Status que a Airticles usa para um post no ar. O acervo também tem
 *  'Agendado', com data futura: esses ficam fora da listagem e do sitemap. */
export const STATUS_PUBLICADO = 'Publicado'

export function isPublicado(post: Pick<Post, 'status'>): boolean {
  return post.status === STATUS_PUBLICADO
}

/** Data de publicação do post. A API usa scheduledAt como data editorial e
 *  deixa createdAt como carimbo do registro. */
export function postDate(post: Pick<Post, 'scheduledAt' | 'createdAt'>): string | null {
  return post.scheduledAt ?? post.createdAt ?? null
}

/** Os posts no ar, do mais recente para o mais antigo. A ordenação não pode
 *  vir da API: a segunda página volta fora de ordem. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = (await getAllPosts()).filter(isPublicado)
  return posts.sort((a, b) => {
    const da = postDate(a)
    const db = postDate(b)
    return (db ? Date.parse(db) : 0) - (da ? Date.parse(da) : 0)
  })
}

export async function getPost(id: string): Promise<PostDetail> {
  const res = await fetch(`${API_BASE}/api/posts/${id}`, {
    headers: { 'X-API-Key': apiKey() },
    next: { revalidate: 300 },
  })
  if (!res.ok) throw new Error(`Airticles API error: ${res.status}`)
  return res.json()
}

// Busca o detalhe (só existe por id) e completa com o item da listagem: o
// detalhe não devolve id/createdAt/updatedAt e manda a data como scheduled_at.
async function withListFields(id: number, item?: Post): Promise<PostDetail> {
  const detail = await getPost(String(id))
  return {
    ...detail,
    id,
    slug: item?.slug ?? detail.slug,
    createdAt: item?.createdAt ?? detail.createdAt,
    updatedAt: item?.updatedAt ?? detail.updatedAt,
    scheduledAt: item?.scheduledAt ?? detail.scheduled_at ?? null,
    metaDescription: item?.metaDescription ?? detail.metaDescription ?? null,
  }
}

// A URL é /blog/<slug> e a API não tem busca por slug, então o slug é resolvido
// pela listagem — mesmo fetch cacheado de 5 min que o /blog já faz.
// Títulos iguais gerariam o mesmo slug: nesse caso vence o primeiro da lista.
export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
  const items = await getAllPosts()
  // Casa pelo slug canônico e também pelo endereço que a Airticles usa nos
  // links entre artigos, que às vezes difere do nosso por acento ou pontuação.
  const item =
    items.find((post) => postSlug(post) === slug) ??
    items.find((post) => aliasesDeSlug(post).includes(slug))
  if (!item) return null
  return withListFields(item.id, item)
}

// Compatibilidade com as URLs antigas /blog/<id>.
export async function getSlugById(id: string): Promise<string | null> {
  const items = await getAllPosts()
  const item = items.find((post) => String(post.id) === id)
  return item ? postSlug(item) : null
}

export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[^\x00-\x7f]/g, '') // tira acentos e outros nao-ASCII
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Slug da URL: o slug curado da Airticles tem prioridade; quando a API manda
// null (o caso de hoje) o título vira a fonte.
export function postSlug(post: { slug?: string | null; title: string }): string {
  const base = post.slug?.trim() ? post.slug : post.title
  return slugify(base) || 'artigo'
}

/** Endereços pelos quais um post pode ser pedido, além do canônico. Um pedido
 *  por alias responde com 308 para o canônico, e não com 404. */
function aliasesDeSlug(post: { slug?: string | null; title: string }): string[] {
  const aliases = new Set<string>()
  if (post.slug?.trim()) aliases.add(post.slug.trim())
  aliases.add(slugify(post.title))
  return [...aliases]
}

// ---------------------------------------------------------------------------
// Corpo do artigo
// ---------------------------------------------------------------------------
//
// A API devolve um documento HTML inteiro por post — <!DOCTYPE>, <html>, um
// <head> com <title> e <meta name="description"> e o texto dentro de <body>.
// Injetar isso cru num <div> era o que punha um segundo <title> em 22 posts e
// uma segunda description em 36: o parser do browser acha essas tags no corpo
// e as considera. Daqui para frente só o conteúdo do <body> vai para a página,
// e o que estava no <head> volta como metadata de verdade.

const RE_BODY = /<body[^>]*>([\s\S]*?)<\/body>/i
const RE_HEAD = /<head[^>]*>[\s\S]*?<\/head>/i
const RE_DOC = /<!DOCTYPE[^>]*>|<\/?html[^>]*>|<\/?body[^>]*>|<meta[^>]*>|<\/?title[^>]*>/gi
const RE_META = /<meta[^>]*>/gi
const RE_TAG = /<[^>]*>/g

// Links que a Airticles escreve de um artigo para outro. Ela aponta para o
// subdomínio do próprio CMS, então cada link interno saía do site levando
// autoridade para arck1pro.blogs.airticles.ai.
const RE_LINK_CMS = /(?:https?:)?\/\/arck1pro\.blogs\.airticles\.ai\/posts\/([^"'\s#?]+)/gi
const RE_HOST_CMS = /(?:https?:)?\/\/arck1pro\.blogs\.airticles\.ai(?:\/[^"'\s]*)?/gi

// A Airticles escreve as perguntas frequentes em três formatos diferentes ao
// longo do acervo: título h3 seguido do texto, um <div class="faq"> por
// pergunta com o título em h2, e pergunta em <p><strong> seguida da resposta em
// <p>. O marco é o começo da seção; os dois padrões seguintes cobrem os três
// casos, e é assim que os 43 posts que têm FAQ declaram FAQPage — não só os 30
// do formato mais comum.
const RE_FAQ_MARCO =
  /<h[1-6][^>]*>\s*Perguntas Frequentes\s*<\/h[1-6]>|<div[^>]*class=["'][^"']*faq[^"']*["'][^>]*>/i
const RE_FAQ_TITULO = /<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>([\s\S]*?)(?=<h[2-4][^>]*>|$)/gi
const RE_FAQ_STRONG =
  /<p[^>]*>\s*<strong[^>]*>([\s\S]*?)<\/strong>\s*<\/p>\s*<p[^>]*>([\s\S]*?)<\/p>/gi

// Resposta curta demais é rótulo, e não resposta: o corte evita mandar ruído
// para o schema.
const FAQ_RESPOSTA_MINIMA = 40

const RE_IMG = /<img\b[^>]*>/gi

const ENTIDADES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
}

/** HTML para texto corrido. Serve para description e para o schema. */
export function htmlParaTexto(html: string): string {
  return html
    .replace(RE_TAG, ' ')
    .replace(/&[a-z]+;|&#\d+;/gi, (e) => ENTIDADES[e.toLowerCase()] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Corta em `max` caracteres sem partir palavra. Prefere terminar numa frase,
 *  que é como a description fica legível na SERP. */
export function limitarTexto(texto: string, max = 160): string {
  const limpo = texto.replace(/\s+/g, ' ').trim()
  if (limpo.length <= max) return limpo

  const janela = limpo.slice(0, max)
  const frase = Math.max(janela.lastIndexOf('. '), janela.lastIndexOf('! '), janela.lastIndexOf('? '))
  if (frase >= max * 0.6) return janela.slice(0, frase + 1).trim()

  const palavra = janela.lastIndexOf(' ')
  return `${janela.slice(0, palavra > 0 ? palavra : max).trim()}…`
}

export type FaqItem = { pergunta: string; resposta: string }

export type Artigo = {
  /** Só o conteúdo do <body>, com os links internos apontando para o site. */
  corpo: string
  /** Description do <head> do artigo, quando a API não manda metaDescription. */
  descriptionDoCorpo: string | null
  /** Perguntas frequentes que o próprio artigo traz, para o FAQPage. */
  faq: FaqItem[]
}

/** Extrai o <head> do artigo e devolve a description que ele declara. */
function descriptionDoHead(html: string): string | null {
  const head = html.match(RE_HEAD)?.[0] ?? html.slice(0, 2000)
  for (const meta of head.match(RE_META) ?? []) {
    if (!/name=["']description["']/i.test(meta)) continue
    const conteudo = meta.match(/content=["']([^"']*)["']/i)?.[1]
    if (conteudo?.trim()) return htmlParaTexto(conteudo)
  }
  return null
}

/** Perguntas frequentes da seção que a Airticles escreve no fim do post. */
function extrairFaq(corpo: string): FaqItem[] {
  const marco = corpo.match(RE_FAQ_MARCO)
  if (marco?.index === undefined) return []

  // Da abertura da seção até o fim do corpo. A FAQ é sempre o último bloco do
  // artigo, e cortar por </div> quebrava nos posts que aninham divs ali.
  const trecho = corpo.slice(marco.index)

  const extrair = (padrao: RegExp): FaqItem[] =>
    [...trecho.matchAll(padrao)]
      .map((par) => ({
        pergunta: htmlParaTexto(par[1]),
        resposta: htmlParaTexto(par[2]),
      }))
      .filter(
        (item) =>
          item.pergunta.length > 0 &&
          item.resposta.length >= FAQ_RESPOSTA_MINIMA &&
          // O próprio título da seção casa com o padrão de título.
          !/perguntas frequentes/i.test(item.pergunta),
      )

  // Filtra antes de decidir o formato: nos posts em <p><strong> o título da
  // seção casa com RE_FAQ_TITULO e, sem o filtro na frente, o fallback nunca
  // rodava.
  const porTitulo = extrair(RE_FAQ_TITULO)
  return porTitulo.length > 0 ? porTitulo : extrair(RE_FAQ_STRONG)
}

/** Reescreve os links entre artigos para as URLs do próprio site. */
function internalizarLinks(corpo: string, destinoPorSlug: Map<string, string>): string {
  return corpo
    .replace(RE_LINK_CMS, (_completo, slug: string) => {
      const alvo = destinoPorSlug.get(decodeURIComponent(slug)) ?? DESTINO_POR_SLUG_APOSENTADO[slug]
      // Sem destino conhecido o link vai para a listagem: ainda é navegação
      // interna, e não um post que não existe mais.
      return alvo ?? '/blog'
    })
    .replace(RE_HOST_CMS, '/blog')
}

/** Imagens do corpo entram com lazy e decode assíncrono: nenhuma delas está na
 *  primeira dobra, e carregar as 3 de cada post junto com o texto atrasava o
 *  LCP do celular sem necessidade. */
function adiarImagens(corpo: string): string {
  return corpo.replace(RE_IMG, (tag) => {
    let saida = tag
    if (!/\bloading=/i.test(saida)) saida = saida.replace(/<img\b/i, '<img loading="lazy"')
    if (!/\bdecoding=/i.test(saida)) saida = saida.replace(/<img\b/i, '<img decoding="async"')
    return saida
  })
}

/** Prepara o HTML que a API devolve para ir à página. */
export function prepararArtigo(html: string, posts: Post[] = []): Artigo {
  const descriptionDoCorpo = descriptionDoHead(html)

  // Só o <body>. Sem <body> declarado, tira o que for de documento.
  const bruto = html.match(RE_BODY)?.[1] ?? html.replace(RE_HEAD, '').replace(RE_DOC, '')

  const destinoPorSlug = new Map<string, string>()
  for (const post of posts) {
    const canonico = `/blog/${postSlug(post)}`
    for (const alias of aliasesDeSlug(post)) destinoPorSlug.set(alias, canonico)
    destinoPorSlug.set(postSlug(post), canonico)
  }

  const corpo = adiarImagens(internalizarLinks(bruto, destinoPorSlug))

  return { corpo, descriptionDoCorpo, faq: extrairFaq(corpo) }
}

/** Description do post, em até 160 caracteres. A da Airticles tem prioridade;
 *  na falta dela vale a do <head> do artigo e, por último, o primeiro
 *  parágrafo do texto. */
export function postDescription(post: Post, artigo?: Artigo): string {
  const candidatas = [
    post.metaDescription,
    artigo?.descriptionDoCorpo,
    artigo ? htmlParaTexto(artigo.corpo) : null,
  ]
  const escolhida = candidatas.find((c) => c && c.trim().length > 40)
  return limitarTexto(escolhida ?? post.title, 160)
}

// Palavras que aparecem em quase todo título do acervo e não dizem nada sobre
// o assunto. Sem esta lista, "como funciona" casa post de holding com post de
// BIM e o bloco de relacionados vira sorteio.
const TERMOS_VAZIOS = new Set([
  'para', 'como', 'mais', 'sobre', 'pelo', 'pela', 'antes', 'entre', 'esse',
  'essa', 'esta', 'este', 'quando', 'onde', 'qual', 'quais', 'todo', 'toda',
  'seus', 'suas', 'muda', 'vale', 'pena', 'frente', 'sendo', 'fazer', 'ainda',
])

/** Termos que identificam o assunto de um post. A listagem da API não devolve
 *  `category` e vem com secondaryKeywords sempre vazio, então o título é a
 *  fonte de assunto que existe para todos os posts. */
function termosDoPost(post: Post): Set<string> {
  const fontes = [post.mainKeyword, ...(post.secondaryKeywords ?? []), post.title]
  return new Set(
    fontes
      .filter(Boolean)
      .flatMap((k) => slugify(String(k)).split('-'))
      .filter((t) => t.length > 3 && !TERMOS_VAZIOS.has(t)),
  )
}

/** Posts irmãos do mesmo assunto, para o bloco de relacionados. Pontua
 *  sobreposição de termos e categoria em comum quando ela existe; desempata
 *  pela data. É o que tira os posts do isolamento sem uma tabela de clusters
 *  mantida à mão. */
export function relacionados(alvo: Post, todos: Post[], limite = 3): Post[] {
  const termosAlvo = termosDoPost(alvo)
  const categoriaAlvo = (alvo as PostDetail).category ?? null

  return todos
    .filter((post) => post.id !== alvo.id && isPublicado(post))
    .map((post) => {
      let pontos = 0
      const categoria = (post as PostDetail).category ?? null
      if (categoriaAlvo && categoria === categoriaAlvo) pontos += 3
      for (const termo of termosDoPost(post)) if (termosAlvo.has(termo)) pontos += 1
      return { post, pontos }
    })
    .sort((a, b) => {
      if (b.pontos !== a.pontos) return b.pontos - a.pontos
      const da = postDate(a.post)
      const db = postDate(b.post)
      return (db ? Date.parse(db) : 0) - (da ? Date.parse(da) : 0)
    })
    .slice(0, limite)
    .map((r) => r.post)
}
