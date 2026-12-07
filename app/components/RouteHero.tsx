import type { ReactNode } from 'react'
import HeroVideo from './HeroVideo'
import s from './routeHero.module.css'

// Hero das rotas internas no desenho da hero da home (a da salte.app): vídeo
// em tela cheia com véu e retícula, sobretítulo, título em Plus Jakarta Sans
// semibold centralizado, texto de apoio e as ações em pílula.

const ESCALAS = {
  grande: s.grande,
  media: s.media,
  compacta: s.compacta,
} as const

export default function RouteHero({
  eyebrow,
  titulo,
  texto,
  acoes,
  escala = 'media',
}: {
  eyebrow?: string
  titulo: ReactNode
  texto?: ReactNode
  acoes?: ReactNode
  escala?: keyof typeof ESCALAS
}) {
  return (
    <section className={`${s.hero} ${escala === 'compacta' ? s.heroCompacta : ''}`}>
      <HeroVideo />
      <div aria-hidden className={s.veu} />
      <div aria-hidden className={s.reticula} />

      <div className={s.conteudo}>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        <h1 className={`${s.titulo} ${ESCALAS[escala]}`}>{titulo}</h1>
        {texto && <p className={s.texto}>{texto}</p>}
        {acoes && <div className={s.acoes}>{acoes}</div>}
      </div>
    </section>
  )
}
