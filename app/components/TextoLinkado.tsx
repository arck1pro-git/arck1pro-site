import Link from 'next/link'
import type { LinkPlanejado } from '@/lib/links-paginas'

/**
 * Texto corrido com, no máximo, um link no trecho planejado por
 * lib/links-paginas. O link herda cor e tipografia do parágrafo e só ganha o
 * sublinhado, para não mudar o desenho da página.
 */
export default function TextoLinkado({ texto, link }: { texto: string; link: LinkPlanejado | null }) {
  if (!link) return <>{texto}</>
  return (
    <>
      {texto.slice(0, link.inicio)}
      <Link href={link.href} className="link-texto">
        {texto.slice(link.inicio, link.fim)}
      </Link>
      {texto.slice(link.fim)}
    </>
  )
}
