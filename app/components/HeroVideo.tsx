'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { HERO_VIDEO } from '@/lib/media'

// O vídeo de fundo das heros: home, rotas internas e comparações. Mesmo
// <video> que cada uma tinha inline; a peça própria existe para as regras
// abaixo valerem nas três sem serem copiadas.
//
// Com movimento reduzido no sistema, o vídeo fica parado no quadro em que
// está, como uma foto de fundo, e acompanha a preferência se ela mudar com a
// página aberta. O autoPlay continua no HTML para todos os outros, que são a
// maioria, então o vídeo começa antes mesmo de o JS carregar.
//
// O botão de pausa é o controle que as diretrizes de acessibilidade pedem para
// qualquer movimento automático de mais de 5 segundos: quem se distrai com o
// vídeo pode pará-lo. Fica no canto inferior esquerdo da hero, na borda do
// conteúdo, longe do botão flutuante do WhatsApp, à direita.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [pausado, setPausado] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const aplicar = () => {
      if (mq.matches) v.pause()
      else v.play().catch(() => {})
    }
    // O estado do botão segue o vídeo, qualquer que seja a causa da pausa.
    const aoTocar = () => setPausado(false)
    const aoPausar = () => setPausado(true)
    v.addEventListener('play', aoTocar)
    v.addEventListener('pause', aoPausar)
    aplicar()
    mq.addEventListener('change', aplicar)
    return () => {
      mq.removeEventListener('change', aplicar)
      v.removeEventListener('play', aoTocar)
      v.removeEventListener('pause', aoPausar)
    }
  }, [])

  const alternar = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <>
      <video
        ref={ref}
        aria-hidden
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      <button
        type="button"
        className="hero-video-pausa"
        onClick={alternar}
        aria-label={pausado ? 'Reproduzir o vídeo de fundo' : 'Pausar o vídeo de fundo'}
      >
        {pausado ? (
          <Play size={14} strokeWidth={2} aria-hidden />
        ) : (
          <Pause size={14} strokeWidth={2} aria-hidden />
        )}
      </button>
    </>
  )
}
