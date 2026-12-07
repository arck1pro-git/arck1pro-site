'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ContatoForm from './ContatoForm'

type Role = 'investidor'

const eyebrows: Record<Role, string> = {
  investidor: 'Candidatura · ARI',
}

const titles: Record<Role, string> = {
  investidor: 'Qualificação de investidor',
}

const subtitles: Record<Role, string> = {
  investidor:
    'O ARI opera por seleção. Preencha seus dados e nossa equipe avalia o seu perfil antes de apresentar as operações abertas.',
}

export default function ContactModal({
  open,
  role,
  onClose,
}: {
  open: boolean
  role: Role | null
  onClose: () => void
}) {
  const [mounted, setMounted] = useState(false)
  const painelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Foco: entra no painel ao abrir e volta para quem abriu ao fechar. Efeito
  // separado do de baixo de propósito: aquele depende do onClose, que chega
  // como arrow function nova a cada render do pai e o faria rodar de novo,
  // puxando o foco de volta para o painel no meio do preenchimento.
  useEffect(() => {
    if (!open || !role || !mounted) return
    const anterior = document.activeElement as HTMLElement | null
    // O painel, e não o primeiro campo: no celular focar o input abriria o
    // teclado por cima do formulário antes de a pessoa ler o título.
    painelRef.current?.focus({ preventScroll: true })
    return () => anterior?.focus?.({ preventScroll: true })
  }, [open, role, mounted])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      // Prende o Tab dentro do painel: sem isso o foco escaparia para a
      // página atrás do véu, que continua no DOM.
      if (e.key === 'Tab' && painelRef.current) {
        const focaveis = painelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
        )
        if (focaveis.length === 0) return
        const primeiro = focaveis[0]
        const ultimo = focaveis[focaveis.length - 1]
        const ativo = document.activeElement
        if (e.shiftKey && (ativo === primeiro || ativo === painelRef.current)) {
          e.preventDefault()
          ultimo.focus()
        } else if (!e.shiftKey && ativo === ultimo) {
          e.preventDefault()
          primeiro.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open || !role || !mounted) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titles[role]}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 300,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--s-6)',
        background: 'rgba(0,16,49,0.6)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}
    >
      <div
        ref={painelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="rounded-4xl"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 560,
          maxHeight: '92svh',
          overflowY: 'auto',
          // A rolagem do formulário não passa para a página atrás do véu.
          overscrollBehavior: 'contain',
          // O painel recebe foco só por programa, para o Tab começar dentro
          // dele; não é um controle, então não leva anel.
          outline: 'none',
          background: '#ffffff',
          border: 'var(--line-1) solid rgba(0,16,49,0.1)',
          padding: 'var(--s-8) var(--s-6) var(--s-6)',
          boxShadow: '0 24px 80px rgba(0,16,49,0.35)',
        }}
      >
        <button
          type="button"
          aria-label="Fechar"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 'var(--s-5)',
            right: 'var(--s-5)',
            width: 36,
            height: 36,
            borderRadius: 'var(--r-pill)',
            border: 'var(--line-1) solid rgba(0,16,49,0.15)',
            background: 'transparent',
            color: 'var(--brand-navy)',
            fontSize: 'var(--fs-18)',
            lineHeight: 1,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ×
        </button>

        {/* Hierarquia invertida antes: o rótulo em caixa alta tinha 16px e o
            título 20px, quase o mesmo peso visual. Agora o rótulo é um
            sobretítulo de 12px e o título sobe para 24–28px, a mesma Poppins
            300 dos títulos de seção. */}
        {/* Dourado chapado (.text-gold-soft), e não a rampa do .text-gold: a
            rampa começa no #fae394, que em 12px some contra o branco. É a
            mesma troca que o rodapé já faz no "1" da marca. */}
        <p
          className="font-display text-gold-soft"
          style={{
            fontSize: 'var(--fs-12)',
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            textAlign: 'center',
            margin: '0 0 var(--s-3)',
          }}
        >
          {eyebrows[role]}
        </p>
        <h2
          className="font-display text-navy"
          style={{
            fontSize: 'clamp(24px, 3vw, 28px)',
            fontWeight: 300,
            lineHeight: 1.15,
            letterSpacing: '-0.01em',
            textAlign: 'center',
            margin: '0 0 var(--s-3)',
          }}
        >
          {titles[role]}
        </h2>
        <p
          className={`font-sans ${role === 'investidor' ? 'hidden lg:block' : ''}`}
          style={{
            fontSize: 'var(--fs-14)',
            lineHeight: 1.55,
            color: 'var(--text-muted)',
            textAlign: 'center',
            margin: '0 auto var(--s-5)',
            maxWidth: 440,
          }}
        >
          {subtitles[role]}
        </p>

        <ContatoForm variant="light" initialRole={role} lockRole compact />
      </div>
    </div>,
    document.body
  )
}
