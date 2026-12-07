'use client'

import { useMemo, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import type { PostCardData } from '@/app/components/PostCard'
import { BLOG_PER_PAGE, blogPageHref } from './paginacao'
import s from './blog.module.css'

export type BlogCard = PostCardData & {
  mainKeyword: string | null
  data: string | null
}

// Sem busca, a página vem da URL (/blog?pagina=N) e os controles são links
// reais: é assim que o Google chega aos posts além dos 12 primeiros. Antes a
// troca de página era só um onClick, e o HTML servido só linkava 12 posts.
// Com busca ativa o filtro é local, então a paginação volta a ser de estado.
export default function BlogList({
  posts,
  pagina,
}: {
  posts: BlogCard[]
  pagina: number
}) {
  const [query, setQuery] = useState('')
  const [searchPage, setSearchPage] = useState(1)
  const searching = query.trim().length > 0

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.mainKeyword?.toLowerCase().includes(q) ?? false),
    )
  }, [posts, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / BLOG_PER_PAGE))
  const currentPage = Math.min(searching ? searchPage : pagina, totalPages)
  const paginated = filtered.slice((currentPage - 1) * BLOG_PER_PAGE, currentPage * BLOG_PER_PAGE)

  const control = (
    target: number,
    label: ReactNode,
    opts: { active?: boolean; disabled?: boolean; aria: string },
  ) => {
    const className = opts.active
      ? `ds-pill ${s.paginaAtiva}`
      : `ds-pill ds-pill--claro ${s.pagina}`
    if (opts.disabled || opts.active || searching) {
      return (
        <button
          key={opts.aria}
          type="button"
          aria-label={opts.aria}
          aria-current={opts.active ? 'page' : undefined}
          disabled={opts.disabled || opts.active}
          onClick={() => setSearchPage(target)}
          className={className}
        >
          {label}
        </button>
      )
    }
    return (
      <Link key={opts.aria} href={blogPageHref(target)} aria-label={opts.aria} className={className}>
        {label}
      </Link>
    )
  }

  return (
    <>
      {/* Apresentação à esquerda e busca à direita, alinhadas às bordas da
          grade, como a abertura das seções da salte. No telefone empilham. */}
      <div className={s.topo}>
        <p className={`ds-lead ${s.intro}`}>
          Este é o blog da ARCK<span className="text-gold">1</span>PRO. Aqui você acompanha as
          análises de mercado e o universo de investimento do ARI.
        </p>

        <div className={s.busca}>
          <Search aria-hidden size={16} strokeWidth={1.8} className={s.buscaIcone} />
          <input
            type="search"
            aria-label="Pesquisar artigos"
            placeholder="Pesquisar artigos…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              // Volta para a primeira página sempre que a busca muda
              setSearchPage(1)
            }}
            className={s.buscaCampo}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="ds-texto" role="status">
          {posts.length === 0
            ? 'Nenhum artigo publicado ainda.'
            : `Nenhum artigo encontrado para “${query}”.`}
        </p>
      ) : (
        <>
          <div className="ds-artigos">
            {paginated.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="ds-artigo">
                <div className="ds-artigo__img">
                  {post.imageUrl && (
                    <div aria-hidden style={{ backgroundImage: `url(${post.imageUrl})` }} />
                  )}
                </div>
                <div>
                  <h2 className="ds-artigo__titulo">{post.title}</h2>
                  <p className={`ds-meta ${s.cardMeta}`}>
                    {post.data ? `${post.data} · ` : ''}Ler artigo
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav aria-label="Paginação do blog" className={s.paginacao}>
              {control(Math.max(1, currentPage - 1), '←', {
                disabled: currentPage === 1,
                aria: 'Página anterior',
              })}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) =>
                control(n, n, { active: n === currentPage, aria: `Página ${n}` }),
              )}
              {control(Math.min(totalPages, currentPage + 1), '→', {
                disabled: currentPage === totalPages,
                aria: 'Próxima página',
              })}
            </nav>
          )}
        </>
      )}
    </>
  )
}
