'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import s from './blog.module.css'

const PER_PAGE = 12

export type BlogCard = {
  id: number
  slug: string
  title: string
  mainKeyword: string | null
  imageUrl: string | null
  data: string | null
}

export default function BlogList({ posts }: { posts: BlogCard[] }) {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.mainKeyword?.toLowerCase().includes(q) ?? false),
    )
  }, [posts, query])

  // Volta para a primeira página sempre que a busca muda
  useEffect(() => {
    setPage(1)
  }, [query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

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
            onChange={(e) => setQuery(e.target.value)}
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
            <nav aria-label="Páginas de artigos" className={s.paginacao}>
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label="Página anterior"
                className={`ds-pill ds-pill--claro ${s.pagina}`}
              >
                ←
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
                const active = n === currentPage
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    aria-current={active ? 'page' : undefined}
                    aria-label={`Página ${n}`}
                    className={active ? `ds-pill ${s.paginaAtiva}` : `ds-pill ds-pill--claro ${s.pagina}`}
                  >
                    {n}
                  </button>
                )
              })}

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                aria-label="Próxima página"
                className={`ds-pill ds-pill--claro ${s.pagina}`}
              >
                →
              </button>
            </nav>
          )}
        </>
      )}
    </>
  )
}
