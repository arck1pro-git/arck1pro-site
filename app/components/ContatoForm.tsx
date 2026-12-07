'use client'

import { useState } from 'react'
import { LEADS_WEBHOOK_URL } from '@/lib/webhook'
import { ArrowUpRight } from "lucide-react";

const investOptions = [
  'R$ 50 mil',
  'R$ 100 mil',
  'R$ 250 mil',
  'R$ 500 mil',
  'R$ 1 milhão ou mais',
]

type Variant = 'light' | 'dark'
type Role = '' | 'investidor'

export default function ContatoForm({
  variant = 'light',
  initialRole = '',
  lockRole = false,
  compact = false,
}: {
  variant?: Variant
  initialRole?: Role
  lockRole?: boolean
  /** Remove o "card" próprio e aperta os espaçamentos — usado dentro do modal,
   *  para o formulário caber na tela sem ultrapassar a altura do viewport. */
  compact?: boolean
}) {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [form, setForm] = useState({
    role: initialRole as Role,
    name: '',
    email: '',
    phone: '',
    estado: '',
    cidade: '',
    alreadyInvests: '',
    investFrom: '',
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (sending) return
    setSending(true)

    const url = new URL(LEADS_WEBHOOK_URL)
    url.searchParams.set('tipo', form.role)
    // Página em que o lead converteu, para o comercial saber de onde veio.
    url.searchParams.set('origem', window.location.pathname)
    url.searchParams.set('nome', form.name)
    url.searchParams.set('email', form.email)
    url.searchParams.set('whatsapp', form.phone)
    url.searchParams.set('estado', form.estado)
    url.searchParams.set('cidade', form.cidade)
    // investe e valor são obrigatórios no webhook (string). Quando o formulário
    // não coleta esses campos, seguem vazios.
    url.searchParams.set('investe', form.alreadyInvests)
    url.searchParams.set('valor', form.investFrom)

    try {
      await fetch(url.toString(), { method: 'POST', mode: 'no-cors' })
    } catch {
      // Não bloqueia a confirmação por falha de rede/CORS: o webhook recebe a
      // chamada mesmo com a resposta opaca.
    }

    setSending(false)
    setSent(true)
  }

  const isInvestidor = form.role === 'investidor'

  const submitLabel = form.role === 'investidor' ? 'Quero me qualificar' : 'Enviar'

  const dark = variant === 'dark'

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: `${compact ? 'var(--s-2)' : 'var(--s-3)'} var(--s-5)`,
    borderRadius: 'var(--r-pill)',
    border: `var(--line-1) solid ${dark ? 'rgba(236,235,231,0.2)' : 'rgba(0,16,49,0.15)'}`,
    background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.6)',
    backdropFilter: 'blur(6px)',
    color: dark ? 'var(--brand-cream)' : 'var(--text)',
    fontSize: 'var(--fs-15)',
    // Sem `outline: 'none'`: o anel de foco dourado do globals.css é o único
    // sinal de qual campo está ativo para quem preenche pelo teclado.
  }

  // Cor de placeholder para selects ainda não escolhidos
  const selectStyle = (value: string): React.CSSProperties => ({
    ...inputStyle,
    cursor: 'pointer',
    color: value
      ? inputStyle.color
      : dark
        ? 'rgba(236,235,231,0.45)'
        : 'var(--text-faint)',
  })

  const cardStyle: React.CSSProperties = compact
    ? {}
    : {
        border: `var(--line-1) solid ${dark ? 'rgba(236,235,231,0.12)' : 'rgba(0,16,49,0.12)'}`,
        background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.5)',
        backdropFilter: 'blur(6px)',
      }

  if (sent) {
    return (
      <div
        // Anuncia a confirmação para leitor de tela: o formulário some e este
        // bloco entra no lugar dele sem mudar o foco.
        role="status"
        className="rounded-4xl"
        style={{
          maxWidth: 560,
          margin: '0 auto',
          padding: compact ? 'var(--s-6) 0' : 'var(--s-12) var(--s-8)',
          textAlign: 'center',
          ...cardStyle,
        }}
      >
        <p
          className={`font-display ${dark ? '' : 'text-navy'}`}
          style={{
            fontSize: 'var(--fs-24)',
            fontWeight: 500,
            marginBottom: 'var(--s-3)',
            color: dark ? 'var(--brand-cream)' : undefined,
          }}
        >
          Recebemos seu contato.
        </p>
        <p
          className="font-sans"
          style={{
            fontSize: 'var(--fs-15)',
            color: dark ? 'rgba(236,235,231,0.6)' : 'var(--text-muted)',
          }}
        >
          Nossa equipe retornará em breve.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-4xl"
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: compact ? 'var(--s-3)' : 'var(--s-4)',
        padding: compact ? '0' : 'var(--s-8) var(--s-6)',
        ...cardStyle,
      }}
    >
      {!lockRole && (
        <select
          required
          aria-label="Perfil"
          name="perfil"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value as Role })}
          className="font-sans"
          style={selectStyle(form.role)}
        >
          <option value="" disabled>
            Sou…
          </option>
          <option value="investidor" style={{ color: 'var(--brand-navy)' }}>
            Sou investidor
          </option>
        </select>
      )}
      <input
        type="text"
        required
        aria-label="Nome completo"
        name="nome"
        autoComplete="name"
        placeholder="Nome completo"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="font-sans"
        style={inputStyle}
      />
      <input
        type="email"
        required
        aria-label="E-mail"
        name="email"
        autoComplete="email"
        spellCheck={false}
        placeholder="E-mail"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="font-sans"
        style={inputStyle}
      />
      <input
        type="tel"
        required
        aria-label="Telefone com DDD"
        name="telefone"
        autoComplete="tel"
        inputMode="tel"
        placeholder="Telefone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        className="font-sans"
        style={inputStyle}
      />
      <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? 'gap-3' : 'gap-4'}`}>
        <input
          type="text"
          required
          aria-label="Estado"
          name="estado"
          autoComplete="address-level1"
          placeholder="Estado"
          value={form.estado}
          onChange={(e) => setForm({ ...form, estado: e.target.value })}
          className="font-sans"
          style={inputStyle}
        />
        <input
          type="text"
          required
          aria-label="Cidade"
          name="cidade"
          autoComplete="address-level2"
          placeholder="Cidade"
          value={form.cidade}
          onChange={(e) => setForm({ ...form, cidade: e.target.value })}
          className="font-sans"
          style={inputStyle}
        />
      </div>
      {isInvestidor && (
        <>
          <select
            required
            aria-label="Você já investe?"
            name="ja_investe"
            value={form.alreadyInvests}
            onChange={(e) => setForm({ ...form, alreadyInvests: e.target.value })}
            className="font-sans"
            style={selectStyle(form.alreadyInvests)}
          >
            <option value="" disabled>
              Você já investe?
            </option>
            <option value="imobiliario" style={{ color: 'var(--brand-navy)' }}>
              Sim, no mercado imobiliário
            </option>
            <option value="financeiro" style={{ color: 'var(--brand-navy)' }}>
              Sim, no mercado financeiro
            </option>
            <option value="nao" style={{ color: 'var(--brand-navy)' }}>
              Ainda não invisto
            </option>
          </select>
          <select
            required
            aria-label="Capital disponível para investir"
            name="capital"
            value={form.investFrom}
            onChange={(e) => setForm({ ...form, investFrom: e.target.value })}
            className="font-sans"
            style={selectStyle(form.investFrom)}
          >
            <option value="" disabled>
              Capital disponível para investir?
            </option>
            {investOptions.map((opt) => (
              <option key={opt} value={opt} style={{ color: 'var(--brand-navy)' }}>
                {opt}
              </option>
            ))}
          </select>
        </>
      )}
      <button
        type="submit"
        className="btn btn--gold"
        disabled={sending}
        style={{
          width: 'fit-content',
          margin: `${compact ? 'var(--s-1)' : 'var(--s-4)'} auto 0`,
          opacity: sending ? 0.7 : 1,
          cursor: sending ? 'default' : 'pointer',
        }}
      >
        {sending ? 'Enviando…' : submitLabel} <ArrowUpRight className="arrow" size={16} strokeWidth={2} aria-hidden />
      </button>
    </form>
  )
}
